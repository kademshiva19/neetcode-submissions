class Solution {
    /**
     * @param {number[]} nums
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    moveZeroes = function(nums) {
        let k = 0;
        for(let i = 0; i < nums.length; i++){
            if(nums[i] != 0){
                let t = nums[k];
                nums[k++] = nums[i];
                nums[i] = t
            }
        }
    }
}
