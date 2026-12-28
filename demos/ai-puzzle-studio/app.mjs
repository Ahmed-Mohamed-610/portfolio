import {GOAL,ORIGINAL,SUDOKU_PRESETS,validatePuzzle,isSolvable,neighbors,scramble,parseSudoku,validateSudoku} from './algorithms.mjs';
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const names={astar:'A* Search',bfs:'Breadth-first',dfs:'Depth-first'};
const fmt=n=>Number(n).toLocaleString('en-US');
let initial=ORIGINAL.slice(),results=[],path=[],step=0,timer=null,worker=null,requestId=0,solvedSudoku=false;
const setStatus=(key,text,error=false)=>{let el=$('#'+key+'-status');el.textContent=text;el.classList.toggle('error',error);};
function stopPlay(){clearInterval(timer);timer=null;$('#play').textContent='▶ Play';}
function cancelRun(){requestId++;if(worker){worker.terminate();worker=null;}$('#run-puzzle').disabled=false;$('#compare').disabled=false;$('#run-sudoku').disabled=false;}
function dispatch(payload,callback,onError){
  cancelRun();const id=requestId;worker=new Worker('./worker.mjs',{type:'module'});
  worker.onmessage=({data})=>{
    if(id!==requestId)return;cancelRun();if(data.error)onError(data.error);else callback(data.result);
  };
  worker.onerror=()=>{if(id===requestId){cancelRun();onError('The solver could not start. Serve the demo over HTTP rather than opening the file directly.');}};
  worker.postMessage(payload);
}
const fields=(container,values)=>$$('#'+container+' strong').forEach((node,i)=>node.textContent=values[i]??'—');
function drawPuzzle(board){
  const parent=$('#puzzle-board');parent.replaceChildren();
  board.forEach((v,i)=>{
    const b=document.createElement('button');b.className='tile'+(v===0?' blank':'')+(v===GOAL[i]?' correct':'');
    b.textContent=v===0?'':String(v);b.setAttribute('aria-label',v?'Tile '+v:'Blank tile');
    b.disabled=v===0;
    b.addEventListener('click',()=>{
      if(path.length){setStatus('puzzle','Reset, shuffle or apply a custom state to begin another experiment.');return;}
      const z=initial.indexOf(0);
      if(Math.abs(Math.floor(z/3)-Math.floor(i/3))+Math.abs(z%3-i%3)!==1)return;
      const moved=initial.slice();[moved[i],moved[z]]=[moved[z],moved[i]];setBoard(moved);
    });parent.append(b);
  });
}
function controls(){
  $('#progress').max=Math.max(0,path.length-1);$('#progress').value=step;
  $('#progress').disabled=path.length<2;$('#step').textContent='Step '+(step)+' / '+Math.max(0,path.length-1);
  $('#play').disabled=path.length<2;$('#prev').disabled=step===0;$('#next').disabled=!path.length||step>=path.length-1;
}
function setBoard(board){
  validatePuzzle(board);cancelRun();stopPlay();initial=board.slice();path=[];results=[];step=0;
  $('#board-input').value=initial.join('');drawPuzzle(initial);controls();fields('puzzle-metrics',[]);
  $('#comparison').innerHTML='<tr><td colspan="6">Choose Compare all to evaluate the same starting board.</td></tr>';
  setStatus('puzzle',isSolvable(initial)?'Solvable parity · ready to search.':'Unsolvable parity · no path exists.',!isSolvable(initial));
}
function renderStep(value){step=Math.max(0,Math.min(path.length-1,value));if(path.length)drawPuzzle(path[step]);controls();}
function displayResult(r){
  stopPlay();path=r.path;step=0;drawPuzzle(path[0]||initial);controls();
  fields('puzzle-metrics',[r.moves===null?'—':fmt(r.moves),fmt(r.expanded),fmt(r.peak),r.elapsedMs.toFixed(2)+' ms']);
  setStatus('puzzle',r.status==='solved'?names[r.method]+' solved in '+r.moves+' moves. Use playback to explore the path.':
    r.status==='limit'?'Search limit reached; no solution was found within these bounds.':'Unsolvable parity · no path exists.',r.status!=='solved');
}
function runPuzzle(methods){
  stopPlay();setStatus('puzzle','Running '+(methods.length===1?names[methods[0]]:'all three strategies')+'…');
  dispatch({type:'puzzle',board:initial,methods},list=>{
    results=list;const body=$('#comparison');body.replaceChildren();
    for(const r of list){let tr=document.createElement('tr');
      for(const v of [names[r.method],r.status,r.moves??'—',fmt(r.expanded),fmt(r.peak),r.elapsedMs.toFixed(2)]){
        let td=document.createElement('td');td.textContent=v;tr.append(td);
      }body.append(tr);
    }
    let preferred=methods.length>1?(list.find(r=>r.method==='astar'&&r.status==='solved')||list.find(r=>r.status==='solved')||list[0]):list[0];
    displayResult(preferred);
  },error=>setStatus('puzzle',error,true));
  $('#run-puzzle').disabled=true;$('#compare').disabled=true;
}
$('#scramble').onclick=()=>setBoard(scramble(18));$('#reset').onclick=()=>setBoard(ORIGINAL);
$('#bad').onclick=()=>setBoard([0,2,1,3,4,5,6,7,8]);
$('#apply').onclick=()=>{
  const t=$('#board-input').value.trim();try{if(!/^\d{9}$/.test(t))throw new Error('Enter exactly nine digits, 0–8.');setBoard([...t].map(Number));}catch(e){setStatus('puzzle',e.message,true);}
};
$('#run-puzzle').onclick=()=>runPuzzle([$('input[name=method]:checked').value]);
$('#compare').onclick=()=>runPuzzle(['bfs','dfs','astar']);
$('#prev').onclick=()=>{stopPlay();renderStep(step-1);};$('#next').onclick=()=>{stopPlay();renderStep(step+1);};
$('#progress').oninput=e=>{stopPlay();renderStep(Number(e.target.value));};
$('#play').onclick=()=>{
  if(timer){stopPlay();return;}if(step>=path.length-1)renderStep(0);
  $('#play').textContent='Ⅱ Pause';timer=setInterval(()=>{renderStep(step+1);if(step>=path.length-1)stopPlay();},420);
};
function readSudoku(){return $$('#sudoku-board input').map(el=>el.value?Number(el.value):0);}
function setSudoku(board){
  cancelRun();solvedSudoku=false;const parent=$('#sudoku-board');parent.replaceChildren();
  board.forEach((v,i)=>{const input=document.createElement('input');input.type='text';input.inputMode='numeric';input.maxLength=1;
    input.value=v?String(v):'';input.className=v?'given':'';input.setAttribute('aria-label','Row '+(Math.floor(i/9)+1)+' column '+(i%9+1));
    input.addEventListener('input',()=>{
      cancelRun();
      if(solvedSudoku){$$('#sudoku-board input.solved').forEach(other=>{if(other!==input)other.value='';other.className='';});solvedSudoku=false;}
      input.value=input.value.replace(/[^1-9]/g,'').slice(0,1);input.className=input.value?'given':'';
      fields('sudoku-metrics',[]);$('#trace').textContent='Run the solver to see real domain revisions and search choices.';$('#sudoku-time').textContent='';
      try{validateSudoku(readSudoku());setStatus('sudoku','Ready to solve.');}catch(e){setStatus('sudoku',e.message,true);}
    });parent.append(input);
  });fields('sudoku-metrics',[]);$('#sudoku-time').textContent='';$('#trace').textContent='Run the solver to see real domain revisions and search choices.';
  setStatus('sudoku','Ready to solve.');
}
$$('[data-preset]').forEach(b=>b.onclick=()=>setSudoku(parseSudoku(SUDOKU_PRESETS[b.dataset.preset])));
$('#clear-sudoku').onclick=()=>setSudoku(Array(81).fill(0));
$('#run-sudoku').onclick=()=>{
  // If a solved board is displayed, use the original given mask for reruns.
  let inputs=$$('#sudoku-board input');
  const board=inputs.map(el=>el.classList.contains('solved')?0:(el.value?Number(el.value):0));
  try{validateSudoku(board);}catch(error){setStatus('sudoku',error.message,true);return;}
  setStatus('sudoku','Propagating constraints and searching…');
  dispatch({type:'sudoku',board},result=>{
    fields('sudoku-metrics',[fmt(result.revisions),fmt(result.pruned),fmt(result.branches),fmt(result.backtracks)]);
    $('#sudoku-time').textContent='Measured time: '+result.elapsedMs.toFixed(2)+' ms';
    $('#trace').textContent=result.trace.map(e=>e.kind==='prune'?'AC-3  · R'+e.row+'C'+e.col+' eliminated '+e.value:'MRV  · R'+e.row+'C'+e.col+' try '+e.value).join('\n')+(result.traceTruncated?'\n… trace capped at 150 events; metrics include the complete run.':'');
    if(result.solution){solvedSudoku=true;inputs.forEach((el,i)=>{el.value=result.solution[i];el.className=board[i]?'given':'solved';});}
    setStatus('sudoku',result.status==='solved'?'Valid solution found. Mint cells were inferred by the solver.':result.status==='limit'?'Branch limit reached.':'No solution exists.',result.status!=='solved');
  },error=>setStatus('sudoku',error,true));$('#run-sudoku').disabled=true;
};
function selectTab(mode){
  const puzzle=mode==='puzzle';$('#panel-puzzle').hidden=!puzzle;$('#panel-sudoku').hidden=puzzle;
  $('#tab-puzzle').setAttribute('aria-selected',String(puzzle));$('#tab-sudoku').setAttribute('aria-selected',String(!puzzle));stopPlay();
}
$('#tab-puzzle').onclick=()=>selectTab('puzzle');$('#tab-sudoku').onclick=()=>selectTab('sudoku');
setBoard(ORIGINAL);setSudoku(parseSudoku(SUDOKU_PRESETS.classic));
