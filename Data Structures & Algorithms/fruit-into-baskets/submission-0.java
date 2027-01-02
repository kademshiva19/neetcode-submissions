class Solution {
    public int totalFruit(int[] fruits) {
        Map<Integer,Integer> map = new HashMap<>();
        int l = 0, best = 0;
        for(int r = 0; r < fruits.length; r++){
            map.merge(fruits[r],1,Integer::sum);
            while(map.size() > 2){
                int f = fruits[l++];
                if(map.merge(f,-1,Integer::sum) == 0){
                     map.remove(f);
                }
            }
            best = Math.max(best,r-l+1);
        }
        return best;
    }
}
 