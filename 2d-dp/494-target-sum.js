/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var findTargetSumWays = function(nums, target) {
    const dp = {};

    function backtrack(i, total) {
        if (i === nums.length) {
            if (total === target) {
                return 1;
            } else {
                return 0;
            }
        }

        const key = `${i},${total}`;

        if (dp[key] !== undefined) {
            return dp[key];
        }

        dp[key] = backtrack(i + 1, total + nums[i]) + backtrack(i + 1, total - nums[i]);

        return dp[key];
    }

    return backtrack(0,0);
};