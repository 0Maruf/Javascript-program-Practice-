// task-1 celscius to fehrenheight 
// function celTofeh (celsius){
//     const fehrenheight = ( celsius * 9 )/ 5+32;

//     return fehrenheight ;
// }
//  console.log(celTofeh(0));
//  console.log(celTofeh(10));
//  console.log(celTofeh(50));
//  console.log(celTofeh(100));


// task-2 number counting 
// function count (numbers , fined ){
//     let count =0 ; 
//     for (let i= 0; i<numbers.length ; i++){
//         if (numbers[i]===fined){
//             count ++ ;
//         }
//     }
//     return  count; 
// }
// console.log (count ([10,7,4,5,2,3,6,9,8,5,22,44,55,66,7,25],5));
// console.log (count ([10,7,4,5,2,3,6,9,8,5,22,6,55,6,7,25],6));


// // task-3 vowels counting 
// function count (str){
//     const vowels = 'aeiouAEIOU';
//     let count =0 ; 
//     for (let char of str ){
//         if (vowels.includes(char)){
//             count++;
//         }
//     }
//     return count ; 
// }
// console.log(count ("bangladesh"));
// console.log(count ("hello BANGLADESH"));
// console.log(count ("download tomorrow  "));
// console.log(count ("likes  BANGLADESH"));
// console.log(count ("indipendent BANGLADESH"));


// task-4 long sentence finding 

function findLongestWord(sentence) {
    const words = sentence.split(" ");
    let longest = "";
  
    for (let word of words) {
      if (word.length > longest.length) {
        longest = word;
      }
    }
  
    return longest;
  }
  console.log("I am learning Programming to become a programmer"); 
  console.log(findLongestWord("I am learning Programming to become a programmer")); 
  // Output: Programming
  
