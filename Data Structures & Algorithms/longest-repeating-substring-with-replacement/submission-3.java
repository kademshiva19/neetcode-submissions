class Solution {
    public int characterReplacement(String s, int k) {
        int[] cnt = new int[126];
        int l = 0, maxFreq = 0, best = 0;
        for(int r = 0; r< s.length(); r++){
            maxFreq = Math.max(maxFreq, ++cnt[s.charAt(r) - 'A']);
            while ((r - l + 1) - maxFreq > k) {
                cnt[s.charAt(l++) - 'A']--;        
            }
            best = Math.max(best, r - l + 1);
        }
        return best;
    }; 
}
