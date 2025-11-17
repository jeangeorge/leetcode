/**
 * @param {string[]} strs
 * @return {string[][]}
 */
var groupAnagrams = function(strs) {
    const map = {};

    strs.forEach(str => {
        const count = new Array(26).fill(0);

        for (let c of str) {
            const pos = c.charCodeAt() - 'a'.charCodeAt();
            count[pos]++;
        }

        const key = count.join(",");

        if (map[key] === undefined) {
            map[key] = [str];
        } else {
            map[key].push(str);
        }
    })

    return Object.values(map);
};