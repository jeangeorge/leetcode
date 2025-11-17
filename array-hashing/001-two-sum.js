/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    const map = {};

    for (let i=0; i<nums.length; i++) {
        const compl = target - nums[i];

        if (map[compl] !== undefined) {
            return [map[compl], i];
        }

        map[nums[i]] = i;
    }
};

// case 1 -> nums=[2, 7, 11, 15]; target=9;
// map={2: 0}; i=0; compl: 7;
// map={2: 0}; i=1; compl: 2; -> return [0, 1]

// case 2 -> nums=[3,2,4]; target=6;
// map={3:0}; i=0; compl=3;
// map={3:0, 2:1}; i=1; compl=4;
// map={3:0, 2:1}; i=2; compl=2; -> return [1,2]

// case 2 -> nums=[3,3]; target=6;
// map={3:0}; i=0; compl=3
// map={3:0}; i=1; compl=3 -> [0,1]
