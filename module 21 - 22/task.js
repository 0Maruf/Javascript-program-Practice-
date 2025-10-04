// Task 1 
// const height = [142,2,5,74,51,20,45,21,21,45,554,85,3,84,251,10,21,54,7];
// let min = height [0];
// for (let i =1 ; i<height.length; i++){
//     if (height[i]< min){
//         min = height[i];
//     }
// }
// console.log(min);



//---------------------------
// //task 2 

// const height = ['Maruf','Fahim','Tamim','Moniruzzajam'];
// let minName = height [0];
// for (let i =1 ; i<height.length; i++){
//     if (height[i]< minName){
//         minName = height[i];
//     }
// }
// console.log(minName);

//------------------------
//task 3 
// function calculateElectronicsBudget(laptopQuantity, tabletQuantity, mobileQuantity) {
//     const laptopPrice = 35000;
//     const tabletPrice = 15000;
//     const mobilePrice = 20000;
//     const totalLaptopCost = laptopQuantity * laptopPrice;
//     const totalTabletCost = tabletQuantity * tabletPrice;
//     const totalMobileCost = mobileQuantity * mobilePrice;
//     const totalBudget = totalLaptopCost + totalTabletCost + totalMobileCost;
//     return totalBudget;
//   }
//   const budget = calculateElectronicsBudget(1, 2, 1);
//   console.log("Total amount :", budget);
  


// ---------------------------------------------
//task 4 

function finedavg (phones){
    let totalprice =0 ; 
    for (let i =0 ; i<phones.length ; i++ ){
        totalprice += phones[i].Price;
    }
    const numofphone = phones.length;
    const avgPrice = totalprice / numofphone;
    return avgPrice;
}

const phones = [
    {Model:"PhoneA", Brand:"Samsung",Price:90600},
    {Model:"PhoneB", Brand:"iphone",Price:10700},
    {Model:"PhoneC", Brand:"itel",Price:50900},
    {Model:"PhoneD", Brand:"samphony",Price:50300},
    {Model:"PhoneE", Brand:"citycell",Price:85000},
]

const average = finedavg (phones);
console.log(average);