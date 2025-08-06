let s1 = "nivasChintu";
const arr = [...new Set(s1)];

console.log(arr);


//using indexOf and lastIndexOf

const str = "NivasChintu";
const s2 = str.split("").filter((char,index,arr)=>{
    return arr.indexOf(char) === arr.lastIndexOf(char)
});

console.log(s2);