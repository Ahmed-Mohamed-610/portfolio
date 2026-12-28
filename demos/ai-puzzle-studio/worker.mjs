import {solvePuzzle,solveSudoku} from './algorithms.mjs';
self.onmessage=({data})=>{
  try {
    if(data.type==='sudoku')self.postMessage({result:solveSudoku(data.board,{checkUniqueness:data.checkUniqueness===true})});
    else self.postMessage({result:data.methods.map(m=>solvePuzzle(data.board,m,{depthLimit:18,maxExpanded:m==='dfs'?100000:181440}))});
  } catch(error){self.postMessage({error:error.message});}
};
