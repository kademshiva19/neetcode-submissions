class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum = (numbers, target) => {
        let x1 = 0;
        let x2 = numbers.length-1;

        while(numbers[x1] + numbers[x2] !== target){
            if(numbers[x1] + numbers[x2] > target){
                x2--;
            }else{
                x1++;
            }
        }
        return [x1+1,x2+1];

    }
}
