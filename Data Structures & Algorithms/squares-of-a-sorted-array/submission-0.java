class Solution {
    public int[] sortedSquares(int[] nums) {
        int n = nums.length, l = 0, r = n-1, idx = n-1;
        int[] res = new int[n];
        while(l <= r){
            int ls = nums[l]*nums[l];
            int rs = nums[r] * nums[r];
            if(ls > rs){ 
                res[idx--] = ls;
                l++;  
            }else{
                res[idx--] = rs;
                r--;
            } 
        }
        return res;
    }
}
