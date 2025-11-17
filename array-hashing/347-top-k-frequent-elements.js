/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var topKFrequent = function(nums, k) {
    const count = {};
    const freq = new Array(nums.length + 1).fill(null).map(item => ([]));


    for (let num of nums) {
        if (count[num] === undefined) {
            count[num] = 1;
        } else {
            count[num]++;
        }
    }



    Object.keys(count).forEach(key => {
        freq[Number(count[key]) - 1].push(key);
    })

    const mostFreq = [];
    for (let i=freq.length-1; i>=0; i--) {
        if (k === 0) {
            break;
        }

        if (freq[i].length > 0) {
            for (let j=0; j<freq[i].length; j++) {
                if (k === 0) {
                    break;
                }
                mostFreq.push(+freq[i][j]);
                k--;
            }
        }
    }

    return mostFreq;
};