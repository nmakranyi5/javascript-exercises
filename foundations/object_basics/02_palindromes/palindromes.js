const palindromes = function (str) {
    const alphanumerical = 'abcdefghijklmnopqrstuvwxyz0123456789';
    const cleanedStr = str.toLowerCase()
    .split("")
    .filter(function (character) {
        return alphanumerical.includes(character);
    })
    .join("");

    const revStr = cleanedStr.split("").reverse().join("");
    return cleanedStr === revStr;
};

// Do not edit below this line
module.exports = palindromes;
