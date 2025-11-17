/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function(s) {
    const validS = s.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
    let i=0, j = validS.length - 1;

    while (i < j) {
        if (validS[i] !== validS[j]) {
            return false;
        }
        i++;
        j--;
    }

    return true;
};