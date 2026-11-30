/**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */
class Solution{
    combinationSum = function (candidates, target) {
    let res = [];
    let path = [];

    function backtrack(start,sum) {
        if (sum == target) {
            res.push([...path]);
            return;
        }

        if (sum > target) {
            return;
        }

        for (let i = start; i < candidates.length; i++) {
            path.push(candidates[i]);
            backtrack(i,sum + candidates[i]);
            path.pop();
        }
    }

    backtrack(0,0);
    return res;
};
}