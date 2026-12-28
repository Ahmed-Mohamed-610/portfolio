/**
 * AI Puzzle Studio — browser-native evolution of Ahmed Khater's Python
 * 8-puzzle and Sudoku coursework. Pure deterministic search kernels;
 * only measured wall-clock time is environment-dependent.
 */
export const GOAL = Object.freeze([0,1,2,3,4,5,6,7,8]);
export const ORIGINAL = Object.freeze([1,2,5,3,4,0,6,7,8]);
const key = s => s.join('');
const GOAL_KEY = key(GOAL);
export function validatePuzzle(board) {
  if (!Array.isArray(board) || board.length !== 9 ||
      Array.from(board).some(v => !Number.isInteger(v) || v < 0 || v > 8) ||
      new Set(board).size !== 9) throw new Error('Enter every tile from 0 to 8 exactly once.');
}
export function inversions(board) {
  validatePuzzle(board);
  const a = board.filter(v => v !== 0);
  return a.reduce((sum,v,i) => sum + a.slice(i+1).filter(w => w < v).length,0);
}
export const isSolvable = board => inversions(board) % 2 === 0;
export function neighbors(state) {
  const z = state.indexOf(0), r = Math.floor(z/3), c = z%3;
  return [[r>0,z-3],[r<2,z+3],[c>0,z-1],[c<2,z+1]]
    .filter(([valid])=>valid).map(([,i])=>{
      const out = state.slice(); [out[z],out[i]]=[out[i],out[z]]; return out;
    });
}
export function manhattan(board) {
  return board.reduce((sum,v,i) => sum + (v ? Math.abs(Math.floor(i/3)-Math.floor(v/3))+Math.abs(i%3-v%3) : 0),0);
}
class MinHeap {
  constructor(){this.a=[];}
  get length(){return this.a.length;}
  push(v){const a=this.a;a.push(v); let i=a.length-1;
    while(i){let p=Math.floor((i-1)/2);if(a[p].f<=v.f)break;a[i]=a[p];i=p;} a[i]=v;}
  pop(){const a=this.a, first=a[0], last=a.pop();if(!a.length)return first;
    let i=0;while(i*2+1<a.length){let c=i*2+1;if(c+1<a.length&&a[c+1].f<a[c].f)c++;
      if(a[c].f>=last.f)break;a[i]=a[c];i=c;} a[i]=last;return first;}
}
const pathFrom = node => { const path=[];for(let n=node;n;n=n.parent)path.push(n.board);return path.reverse(); };
export function solvePuzzle(board, method='astar', {maxExpanded=181440,depthLimit=18}={}) {
  validatePuzzle(board);
  if(!['bfs','dfs','astar'].includes(method))throw new Error('Unknown search algorithm.');
  if(!Number.isInteger(maxExpanded)||maxExpanded<1||!Number.isInteger(depthLimit)||depthLimit<0)throw new Error('Invalid search limits.');
  const started=performance.now();let expanded=0,peak=1,generated=1;
  const finish=(status,path=[])=>({method,status,path,moves:path.length?path.length-1:null,
    expanded,generated,peak,elapsedMs:performance.now()-started,depthLimit:method==='dfs'?depthLimit:null});
  if(!isSolvable(board)){peak=0;generated=0;return finish('unsolvable');}
  const start={board:board.slice(),depth:0,parent:null,f:manhattan(board)};
  let frontier=method==='astar'?new MinHeap():[],head=0;
  frontier.push(start);
  const seen=new Map([[key(board),0]]);
  let cutoff=false;
  const size=()=>method==='bfs'?frontier.length-head:frontier.length;
  while(size()){
    const current=method==='bfs'?frontier[head++]:frontier.pop(),k=key(current.board);
    if(method==='bfs')frontier[head-1]=null;
    if(current.depth!==seen.get(k))continue;
    if(expanded>=maxExpanded)return finish('limit');
    expanded++;
    if(k===GOAL_KEY)return finish('solved',pathFrom(current));
    if(method==='dfs'&&current.depth>=depthLimit){cutoff=true;continue;}
    const next=neighbors(current.board);if(method==='dfs')next.reverse();
    for(const b of next){
      const g=current.depth+1,kk=key(b);
      if(seen.has(kk)&&seen.get(kk)<=g)continue;
      seen.set(kk,g);
      frontier.push({board:b,depth:g,parent:current,f:g+manhattan(b)});generated++;
    }
    peak=Math.max(peak,size());
  }
  return finish(cutoff?'limit':'unsolvable');
}
/** Generate a reproducible or random solvable state by legal blank moves. */
export function scramble(steps=20,rng=Math.random) {
  let board=GOAL.slice(),last=null;
  for(let i=0;i<steps;i++){
    const options=neighbors(board).filter(n=>key(n)!==last);
    last=key(board);board=options[Math.floor(rng()*options.length)];
  }return board;
}
export const SUDOKU_PRESETS=Object.freeze({
  classic:'530070000600195000098000060800060003400803001700020006060000280000419005000080079',
  challenge:'000000010400000000020000000000050407008000300001090000300400200050100000000806000',
  expert:'100007090030020008009600500005300900010080002600004000300000010040000007007000300'
});
export function parseSudoku(str){
  const clean=String(str).replace(/\s/g,'').replace(/\./g,'0');
  if(!/^[0-9]{81}$/.test(clean))throw new Error('Use exactly 81 digits (0 or . for blanks).');
  return [...clean].map(Number);
}
const PEERS=Array.from({length:81},(_,i)=>{
  let r=Math.floor(i/9),c=i%9, peers=[];
  for(let j=0;j<81;j++)if(i!==j&&(Math.floor(j/9)===r||j%9===c||
    Math.floor(Math.floor(j/9)/3)===Math.floor(r/3)&&Math.floor((j%9)/3)===Math.floor(c/3)))peers.push(j);
  return peers;
});
const ALL=0x1ff;
const bits=mask=>Array.from({length:9},(_,i)=>1<<i).filter(x=>mask&x);
const num=mask=>Math.log2(mask)+1;
export function validateSudoku(board){
  if(!Array.isArray(board)||board.length!==81||Array.from(board).some(v=>!Number.isInteger(v)||v<0||v>9))throw new Error('Sudoku requires 81 cells, each blank or 1–9.');
  for(let i=0;i<81;i++)if(board[i]&&PEERS[i].some(j=>board[j]===board[i]))throw new Error('Conflicting givens in a row, column or box.');
}
export function solveSudoku(board,{maxBranches=100000,traceLimit=150,checkUniqueness=false}={}){
  validateSudoku(board);
  if(!Number.isInteger(maxBranches)||maxBranches<1||!Number.isInteger(traceLimit)||traceLimit<0)throw new Error('Invalid search limits.');
  if(typeof checkUniqueness!=='boolean')throw new Error('Invalid uniqueness option.');
  const started=performance.now(),trace=[],branchTrace=[];let revisions=0,branches=0,backtracks=0,pruned=0,limited=false,solutions=0,solution=null;
  const note=(kind,i,value)=>{
    const event={kind,cell:i+1,row:Math.floor(i/9)+1,col:i%9+1,value};
    if(trace.length<traceLimit)trace.push(event);
    if(kind==='branch'&&branchTrace.length<traceLimit)branchTrace.push(event);
  };
  function ac3(dom,queue){
    for(let q=0;q<queue.length;q++){
      const [i,j]=queue[q];revisions++;
      if(dom[j]&&!(dom[j]&(dom[j]-1))&&(dom[i]&dom[j])){
        dom[i]&=~dom[j];pruned++;note('prune',i,num(dom[j]));
        if(!dom[i])return false;
        for(const k of PEERS[i])if(k!==j)queue.push([k,i]);
      }
    }return true;
  }
  function search(dom){
    if(dom.some(x=>!x))return;
    let varId=-1,min=10;
    for(let i=0;i<81;i++){const n=bits(dom[i]).length;if(n>1&&n<min){min=n;varId=i;}}
    if(varId===-1){solutions++;if(!solution)solution=dom.map(num);return;}
    for(const bit of bits(dom[varId])){
      if(branches>=maxBranches){limited=true;return;}
      branches++;note('branch',varId,num(bit));
      const clone=dom.slice();clone[varId]=bit;
      // Copying per branch keeps failed forward checking and propagation isolated.
      const before=solutions;
      if(ac3(clone,PEERS[varId].map(k=>[k,varId])))search(clone);
      if(solutions===before)backtracks++;
      if(limited||solutions>=(checkUniqueness?2:1))return;
    }
  }
  const domains=board.map(v=>v?1<<(v-1):ALL);
  if(ac3(domains,PEERS.flatMap((ps,i)=>ps.map(j=>[i,j]))))search(domains);
  const uniqueness=!checkUniqueness?'not-checked':solutions>=2?'multiple':limited?'unknown':solutions===1?'unique':'none';
  return {status:solution?'solved':limited?'limit':'unsolvable',solution,revisions,branches,backtracks,pruned,trace,branchTrace,solutionsFound:solutions,uniqueness,
    elapsedMs:performance.now()-started,traceTruncated:trace.length<pruned+branches,branchTraceTruncated:branchTrace.length<branches};
}
