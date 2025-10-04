function checkEven(num){
    if ( num % 2 !==0){
        return num * 2;
    }
    else {
        return num/2 ;
    }
}


console.log ("result (5): ", checkEven(5) );
console.log ("result (8): ", checkEven(8) );