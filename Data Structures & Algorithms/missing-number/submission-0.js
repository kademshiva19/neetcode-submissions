class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    missingNumber= function(nums) {
        let sum = 0;
        for(let i = 0; i < nums.length; i++){
            sum += i + 1 - nums[i];
        }
        return sum;
    }
}
