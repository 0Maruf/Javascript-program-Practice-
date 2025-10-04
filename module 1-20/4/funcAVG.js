function average (number , size ){
    let sum =0 ;

for (let i=0; i<size ; i++){
    sum +=number[i];
}
const avg = sum / size ;
return avg ;

}

const nums = [12,10,11,22,50];
const avg = average (nums , nums.length);

console.log("Average :", avg);