class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubArray= function(A) {
        var prev = 0;
        var max = -Number.MAX_VALUE;

        for(let i = 0;i< A.length; i++){
            prev = Math.max(prev+A[i],A[i]);
            max = Math.max(max,prev);
        }
        return max;
    }
}
