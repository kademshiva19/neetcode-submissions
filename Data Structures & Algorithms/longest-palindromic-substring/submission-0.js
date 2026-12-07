/**
 * @param {string} s
 * @return {string}
 */
class Solution{
 longestPalindrome = function(s) {
    function solve(i, j) {
        if (i >= j) return true;

        return s[i] === s[j] && solve(i + 1, j - 1);
    }

    let maxi = 0, ans;

    for (let i = 0; i < s.length; i++) {
        for (let j = i; j < s.length; j++) {
            if (solve(i, j)) {
                if (j - i + 1 > maxi) {
                    maxi = j - i + 1;
                    ans = s.slice(i, j + 1);
                }
            }
        }
    }

    return ans;
}; 
} 
