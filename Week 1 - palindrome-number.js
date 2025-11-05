function isPalindrome(x){
    if(x<(-(2**31)) || x > (2**31)){
        return false
    }
    const originalStrNum = `${x}`
    console.log(originalStrNum)
    const reversedStrNum = originalStrNum.split('').reverse().join('');
    console.log(reversedStrNum)

    if(originalStrNum === reversedStrNum){
        return true
    }
    return false
};

console.log(isPalindrome(121))