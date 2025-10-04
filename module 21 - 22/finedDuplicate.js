const name = ['abul', 'babul','kabul','abul','kabul'];

function duplicate (array){
    const unit =[];
for (const item of array)   
    if (unit.includes(item)=== false){
        unit.push(item);
    }
    return unit ;
}


const newarray=duplicate(name);
console.log(newarray);