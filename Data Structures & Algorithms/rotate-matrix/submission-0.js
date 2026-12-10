class Solution {
    /**
     * @param {number[][]} matrix
     * @return {void}
     */
 rotate = (matrix) => {
    for(let i = 0; i < matrix[0].length; i++){
        for(let j = i+1; j < matrix.length; j++){
            [matrix[j][i],matrix[i][j]] = [matrix[i][j],matrix[j][i]];
        }
    }
    for(let i = 0; i < matrix.length; i++){
        matrix[i].reverse();
    }
};
}