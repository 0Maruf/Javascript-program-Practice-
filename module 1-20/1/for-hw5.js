let count = 81 ;
let timer = setInterval(function(){
    console.log(count);
    count--;
    if(count<65){
        clearInterval(timer);
    }
}, 1000);