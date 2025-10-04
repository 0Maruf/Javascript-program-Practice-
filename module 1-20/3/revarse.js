const sentence = ' i am learning web devlopment ';



// let rev = '';
// for ( const letter of sentence){
//     // console.log(letter);
//     rev = letter + rev;
// }
// console.log(rev);


// anaother way 
// for ( let i =0 ; i<sentence.length ; i++){
//     // console.log(i);
//     // console.log(sentence[i])
//     const letter = sentence[i];
//     rev = letter + rev ;
// }


// shortcut way 

const rev = sentence.split(' ').reverse(' ').join(' ') ;
console.log(rev);
