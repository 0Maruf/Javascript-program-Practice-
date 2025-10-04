function countBinary (BinaryStr){
    let count =0 ;
    for (let i=0; i<BinaryStr.length; i++){
        if (BinaryStr[i]==='0'){
            count ++;
           
        }
   
    } 
    return count ;

}

const binaryNumber = "1101010101001110010100101";
const zeroCount = countBinary (binaryNumber);

console.log("total 0 binary is : ", zeroCount );