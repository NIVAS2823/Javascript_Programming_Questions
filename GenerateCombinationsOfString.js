//using for loop
let combinations = (str)=>{
    let tempArr = [];
    let resultArr = [];
    for(let i = 0;i<str.length;i++){
        tempArr = [str[i]];
        console.log(tempArr);
        let index = 0;
        while(resultArr[index]){
            tempArr.push(""+resultArr[index]+str[i]);
            index++;
        }
        resultArr = resultArr.concat(tempArr);
    }
    return resultArr;
};

console.log(combinations("Nivas"));

//Recursion 

let combinationsRecursive = (str,index = 0,current = '')=>{
    if(index === str.length){
        console.log(current);
        return;
    }
    combinationsRecursive(str,index+1,current+str[index]);

    combinationsRecursive(str,index+1,current);
};

console.log(combinationsRecursive("Nivas"));