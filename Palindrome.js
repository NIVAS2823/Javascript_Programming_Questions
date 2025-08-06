let checkPalindrom = (str)=>{
    return str === str.split("").reverse().join("");
}
console.log(checkPalindrom("mom"));
console.log(checkPalindrom("Nivas"));

//two pointers 

function palindrome(str){
    let left = 0;
    let right = str.length-1;
    while(left < right){
        if(str[left] != str[right]){
            return false;
        }
        right--;
        left++;
    }
    return true;
}

console.log(palindrome("mom"));