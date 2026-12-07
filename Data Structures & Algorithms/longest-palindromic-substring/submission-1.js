class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
longestPalindrome(s) {
  let l = 0,l1 = 0, r = 0,r1 = 0;
  
  for (let i = 0; i < s.length; i++)
    for (let j of [i, i+1])
      for (l = i, r = j; s[l] && s[l] === s[r]; l--, r++)
        [l1, r1] = (r-l+1) > (r1-l1+1) ? [1, r] : [l1, r1];
  
  return s.substring(l1, r1+1);
}
}

