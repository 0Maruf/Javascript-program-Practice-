// function leapyear (year){
//     if (year % 4===0){
//         return true;
//     } else {
//         return false;
//     }
// }
// const inyear = leapyear (2440);
// console.log(inyear);


function leapyear2 (year){
    if (year % 100  !==0 && year % 4===0){
        return true;
    } 
    else if (year % 100===0 && year %400===0){
        return true ;
    }
   
    else {

        return false;
    } 
}
const inyear = leapyear2 (2200);
const inyear1 = leapyear2 (2200);
const inyear2 = leapyear2 (2200);
const inyear3 = leapyear2 (2200);
const inyear4 = leapyear2 (2200);
console.log(inyear);
console.log(inyear1);
console.log(inyear2);
console.log(inyear3);
console.log(inyear4);