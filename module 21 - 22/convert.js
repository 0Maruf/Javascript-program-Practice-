//Simple 

//  function inchTofeet (inch){
//     const feet = inch / 12;
//     return feet ;
// }
// const height = inchTofeet(75);
// console.log(height);

function inchTofeet2(inch){
    const feetfraction = inch / 12;
    const feetnumber = parseInt(feetfraction);
    const intrem = inch % 12;
    const result = feetnumber + ' ft ' + intrem + ' inch '
    return result ;
}
const height2 = inchTofeet2(75);
console.log(height2);