// // function calculateMoney(ticketSale){
// //     if (ticketSale<0){
// //         return "invalid number"
// //     }
// //     const payTicket = 120*ticketSale;
// //     const gateMan = 500;
// //     const stafEat = 8*50;
// //     const totalCharge = gateMan+stafEat;
// //     const savingMoney = payTicket-totalCharge;
// //     return savingMoney ;
// // }

// // const output = calculateMoney (10);
// // console.log(output);
// // const output2 = calculateMoney (-5);
// // console.log(output2);



// // //-----------------------------------------------------------

// // function checkName (name){
// //     if (typeof name !== 'string'){
// //         return "invalid"
// //     }
// //     let lastletter = name.slice(-1);
// //     lastletter = lastletter.toLowerCase();
// //     let letArray = ['a','e','i','o','u'];
// //     if (letArray.includes(lastletter)){
// //         return "Good Name"
// //     }
// //     else{
// //         return "Bad Name"
// //     }
// // }
// // const output = checkName("Maruf");
// // const output2 = checkName("Shumi");
// // const output3 = checkName("Ritu");
// // console.log(output);
// // console.log(output2);
// // console.log(output3);

// //-----------------------------------------------------------

// // function deletedInvalids (array){
// //     if (!Array.isArray(array)){
// //         return "Please array number de ";
// //     }
// //     const validNumber = array.filter(function(item){
// //         return typeof item === "number" && !isNaN(item);
// //     });
// //     return validNumber ;
// // }

// // const Input = [1,5,-6,'ami'];
// // const result = deletedInvalids(Input);
// // console.log(result);

// //---------------------------------------------------------------



// const userInfo = {
//     name: "Maruf",
//     barthYear: 2005,
//     siteName: "Youtube"
// }
// function password (info){
//     if (
//         typeof info.name !=="string" || 
//         typeof info.siteName !== "string"||
//         typeof info.barthYear !=="number"||
//         info.barthYear.toString().length !==4
//     ){
//         return "Invalid Information"
//     }
// const genPass = `${info.siteName}#${info.name}@${info.barthYear} ` ;
// return genPass ;
// }

// // // const WrongINfo = {
// // //     name: "Maruf",
// // //     barthYear: "Hello"
// // //     siteName: 2005,
// // // };
// // // console.log(password(WrongINfo));
// console.log(password(userInfo));



// //--------------------------------


// function monthlySavings (payment , livingCost){
//     // check input 
//     if (!Array.isArray(payment)||
//     typeof livingCost !=="number"
// ){
//     return "Invalid input"
// }

// // step -1 calculate total incame  after  tax 
// let totalIncome =0;
// for (let i =0 ; i<payment.length; i++){
//     let amount = payment[i];

//     // only if it a number 
//     if (typeof amount!=="number") 
//         continue ;
//     if (amount>=3000){
//         amount = amount-(amount*0.2); // vat 20% kata hoilo taxxxx
//     }
//     totalIncome+=amount;
// }
// //step 2 : subtract living cost 
// const saving = totalIncome - livingCost ;

// // step 3 return base on saving 
// if (saving<=0){
//     return saving ;
// }
// else{
//     return "Earn More"
// }
// }
// console.log(monthlySavings([500, 1000], 3000));