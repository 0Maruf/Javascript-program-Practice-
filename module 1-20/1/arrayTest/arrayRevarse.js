// 
// revarse korci 

// const color =['red','blue','green','orange'];
// let rev_value = [];

// for(let i = color.length-1 ; i>=0;i--){
//     rev_value.push(color[i]);
// }
// console.log(rev_value);



// even number finding 
// const number = [15,45,88,66,32,44,12,10];
// let evenNum=[];
// for (let i=0 ; i<number.length ; i++){
//     if (number[i] % 2===0 ){
//         evenNum.push(number[i]);
//     }
// }
// console.log(evenNum);



// // name gula aksathe kore akta word banano : 
// var name = ['Maruf','Ritu','Shumi','Rodela','Marufa','Fahim'];
// let combineString="";

// for (let names of name ){
//     combineString+=names;
// }
// console.log(combineString);



const sentence = "i love  bangladesh"
const words = sentence.split(' ');
const revarseWord = words.reverse();
const revarsSentence = revarseWord.join(' ');
console.log(revarsSentence);