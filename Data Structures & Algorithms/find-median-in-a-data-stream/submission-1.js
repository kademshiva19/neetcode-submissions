class MedianFinder {
    constructor() {
        this.arr = [];
    }

    /**
     *
     * @param {number} num
     * @return {void}
     */
    addNum = function(num) {
        const bs = n => {
            let start = 0;
            let end = this.arr.length;
            while (start < end){
                let mid = Math.floor((start+end)/2);
                if(n>this.arr[mid]) return mid+1;
                else end = mid;
            }
            this.arr.splice(start,0,n);
        }
        if(this.arr.length === 0) this.arr.push(num);
        else bs(num);
    }

    /**
     * @return {number}
     */
    findMedian = function() {
        const mid = Math.floor(this.arr.length/2);
        return (this.arr.length%2==0) ? (this.arr[mid-1]+this.arr[mid]/2) : this.arr[mid];
    }
}
