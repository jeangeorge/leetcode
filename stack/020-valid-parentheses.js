/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function(s) {
    if (s.length === 1) {
        return false;
    }

    const stack = [];

    for (let i=0; i<s.length; i++) {
        if (s[i] === "(" || s[i] === "{" || s[i] === "[") {
            stack.push(s[i]);
        } else {
            const top = stack.pop();
            if ((s[i] === ")" && top === "(") || (s[i] === "}" && top === "{") || (s[i] === "]" && top === "[")) {
                continue;
            } else {
                return false;
            }
        }
    }

    if (stack.length > 0) {
        return false;
    }

    return true;
};

// stack=["("]; i=0; s[i]="("
// stack=["(","["]; i=1; s[i]="["
// stack=["("]; i=2; s[i]="]"; top="["