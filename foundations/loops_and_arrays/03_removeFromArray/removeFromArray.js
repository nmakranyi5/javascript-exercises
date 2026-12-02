const removeFromArray = function() {
    let arr = arguments[0];
    for(let i = 1; i < arguments.length; i++) {
        let arg = arguments[i];
        arr = arr.filter((num) => num !== arg)
    }
    return arr;
};

// Do not edit below this line
module.exports = removeFromArray;
