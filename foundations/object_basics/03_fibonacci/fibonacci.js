const fibonacci = function(num) {
    if(typeof num !== 'number' || Number.isNaN(num) || num < 1){
        return "OOPS";
    }

    let prev1 = 1
    let prev2 = 0

    for(let i = 2; i <= num; i++){
        let current = prev1 + prev2;
        prev2 = prev1;
        prev1 = current;
    }
    return prev1;
};

// Do not edit below this line
module.exports = fibonacci;
