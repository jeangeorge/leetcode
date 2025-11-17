/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
    let left = 0, right = 1, max = 0;

    while(left < prices.length && right < prices.length && left < right) {
        if (prices[right] - prices[left] > max) {
            max = prices[right] - prices[left];
        }

        if (prices[right] < prices[left]) {
            left = right;
            right = left + 1;
        } else {
            right += 1;
        }
    }

    return max;
};
