class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    numDecodings = function (s) {
    const n = s.length, memo = Array(n + 1).fill(0);
    memo[n] = 1;
    for (let i = n - 1; i > -1; i--) {
        if (s[i] == 0) continue;
        memo[i] = memo[i + 1];
        if (s[i] + s[i + 1] <= 26) memo[i] += memo[i + 2];
    }
    return memo[0];
};
}