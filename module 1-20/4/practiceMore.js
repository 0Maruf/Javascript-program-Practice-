
// // factorial 

// function factorial (n){
//     let result = 1;
//     for (let i = 1; i<=n ; i++){
//         result *=i;
//     }
//     return result ;
// }

// const fact = factorial(5);
// console.log("Factorial value : ", fact);


// // prime number 
// function isPrime(n){
//     if (n<=1) {
//         return false ;
//     }
//     for (let i =2 ; i <n ; i++){
//         if (n % i ===0){
//             return false ; 
//         }
//     }
//      return true 
// }

// const answer0 = isPrime(10);
// const answer1 = isPrime(45);
// const answer2 = isPrime(8);
// const answer3 = isPrime(21);
// const answer4 = isPrime(7);

// console.log("Prime number is : ", answer0 );
// console.log("Prime number is : ", answer1 );
// console.log("Prime number is : ", answer2 );
// console.log("Prime number is : ", answer3 );
// console.log("Prime number is : ", answer4 );



// Count Vowels in a String
// একটি ফাংশন তৈরি করো যা একটি string নেবে এবং তাতে থাকা vowels (a, e, i, o, u) গুনে রিটার্ন করবে।

// function countVowels (str){
//     let count =0 ;
//     for( let i =0 ;i<str.length;i++){
//         if ( "aeiou".includes(str[i].toLowerCase())){
//             count++;
//         }
//     }return count ;
// }


// const answer = countVowels("Maruf");
// console.log(answer);



// fibonacci series 

function fibonacci (n){
    let a =0 , b=1 , next ;
    for (let i =1 ; i<n ; i++){
        next = a + b ;
        a=b ;
        b=next;
    }
    return a ;

}

const answer = fibonacci (10);
console.log("fibonacci value is : ",answer);
