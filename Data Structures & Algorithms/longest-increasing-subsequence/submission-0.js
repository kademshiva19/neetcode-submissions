class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
lengthOfLIS = function(nums) {
    let n= nums.length;
    let dp= Array(n).fill(1);//fill with 1 as min sunsequence can be 1(itself)
    
    let lisLength= 1;//longest increasing subsequence length

    for(let i=1; i<n;i++){
        //to find the smalled element of left curr elenent
        for(let j=0; j<i;j++){
            if(nums[j] < nums[i]){
                //we are using max coz dp[i] can alredy be present but we have to find longest substring thats why we compare each time
                dp[i]= Math.max(dp[i], dp[j]+1);
                lisLength= Math.max(lisLength, dp[i]);//then update lisLength also
            }
        }
    }
    return lisLength;
    }
}
