const person={
    Name: 'Maruf',
    Age: 22,
    Country: 'Bangladesh',
};

person.contact="01717107939";


for (let key in person){
    console.log(key + ":", person[key]);
}