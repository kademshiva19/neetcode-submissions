/**
 * @param {character[][]} board
 * @param {string[]} words
 * @return {string[]}
 */
class Solution{
findWords = function(board, words) {
    const m = board.length;const n = board[0].length;
    const set=new Set();
  const buildTrie = () => {
      let root = {};
      for(let word of words){
          let node = root;
          for(let c of word){
              if(node[c]==null){
                  node[c] = {}
              }
              node = node[c];
          }
          node.isWord = true;
      }
      return root;
    }
  const search = (board,i,j,tr,s)=>{
      if(i < 0 || j < 0 || i >= m || j >=n){
          return;
      }
      const char = board[i][j];
      if(char==='#') return;
      board[i][j]='#'
      let node = tr[char];
      if(node){
          s=s+char;
          if(node.isWord){
              set.add(s);
          }
          search(board,i+1,j,node,s);
          search(board,i-1,j,node,s);
          search(board,i,j+1,node,s);
          search(board,i,j-1,node,s);
      }
      board[i][j] = char;
  }
  const trie = buildTrie();
    
    for(let i = 0 ; i < m; i++){
        for (let j = 0; j < n ; j++){
           search(board,i,j,trie,'') 
        }
    }
    return Array.from(set);
};
}