/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isAnagram = function(s, t) {
    const count = {};

    if (s.length !== t.length) {
        return false;
    }

    for (let c of s) {
        if (count[c] === undefined) {
            count[c] = 1;
        } else {
            count[c] += 1;
        }
    }

    for (let c of t) {
        if (!(c in count)) {
            return false;
        }

        if (count[c] === 0) {
            return false;
        }

        count[c] -= 1;
    }

    for (let key of Object.keys(count)) {
        if (count[key] > 0) {
            return false;
        }
    }

    return true;
};