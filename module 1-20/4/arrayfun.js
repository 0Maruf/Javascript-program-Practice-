

function sumoff (number){
let sum=0;
   for (const numbe of number){
    console.log(numbe);
    sum=sum+numbe;
  
   }
   return sum ;
}

const numb = [12,12,23,45];
const sum= sumoff(numb);
console.log("The sum is :",sum);