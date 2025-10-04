const friends = ['maruf','shumi', 'ritu','tasniya'];
console.log(friends);


// checking / true false 
console.log(friends.includes('ritu'));
console.log(friends.includes('shumi'));
console.log(friends.includes('Hello'));

// use if condition 
if (friends.includes('maruf')){
    console.log('open');
}
else{
    console.log('null value ')
}