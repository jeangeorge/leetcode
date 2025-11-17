/**
 * @param {number[]} nums
 * @return {boolean}
 */
var containsDuplicate = function(nums) {
    const map = {}

    for (let num of nums) {
        if (map[num] !== undefined) {
            return true;
        }
        map[num] = true;
    }

    return false;
};