// // // // let i = 1;
// // // // while (i <= 60) {
// // // // //   console.log("I will invest at least 6 hrs every single day for next 60 days!",i);
// // // // //   i++;
// // // // // }

// // // // let num=61;
// // // // while(num<=100){
// // // //   if (num % 2 !==0){
// // // //     console.log(num);
// // // //   }
// // // //   num++;
// // // // }


// // // let num = 78 ;
// // // while (num <= 98 ){
// // //   if (num % 2 ===0) {
// // //     console.log(num);
// // //   }
// // //   num++;
// // // }


// // let i = 91;
// // let oddsum=0;
// // while (i<=129){
// //   if (i % 2 !==0){
// //     oddsum += i;
// //   }
// //   i++;
// // }
// // console.log("sum is = ",oddsum);






// let i =51;
// let evensum=0;
// while (i<=85){
//   if (i % 2 ==0){
//     evensum += i;
//   }
//   i++;
// }
// console.log("even sum is = ",evensum);



// // namota 
// let num=1;
// while (num<=10){
//   console.log("9 X " + num  +  " = " + (9*num));
//   num++;
// }


// // countDown timer 
// let count =81;
// while(count >=65){
//   console.log(count);
//   count--;
// }

// let sum =0;
// let num=1;
// while(true){
//     sum+=num;
//     if(sum >=100){
//         break;
//     }
//     num++;
//     console.log(num);

// }
// console.log("final sum :", sum);
// console.log("last number added :", num);



// // ১ থেকে ১০০ পর্যন্ত লুপ চালাতে হবে, আর যখন প্রথম স্কয়ার নাম্বার (যেমন ৪, ৯, ১৬ ইত্যাদি) পাওয়া যাবে, তখন break দিয়ে থামাতে হবে।
// let number =1 ;
// while (number<=100){
//     let squareRoot=Math.sqrt(number);
//     if (squareRoot===Math.floor(squareRoot)){
//         console.log("1st square number found =",number);
//         // break;
//     }
//     number++;
// }


// const number = [11,22,33,44,55,66,77,88,99];
// console.log(number);

// number.reverse();

// console.log(number);





const number = [11,22,33,44,55,66,77,88,99];
for(const num of number){
    console.log(num);

}