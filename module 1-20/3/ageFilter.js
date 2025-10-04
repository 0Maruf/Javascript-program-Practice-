const person=[
    {
        Name: 'Maruf',
        Age: 22,
        Country: 'Bangladesh',
    },
    {
        Name: 'Fahim',
        Age: 18,
        Country: 'Bangladesh',
    },
    {
        Name: 'Tamim',
        Age: 19,
        Country: 'Bangladesh',
    },
    {
        Name: 'Monir',
        Age: 10,
        Country: 'Bangladesh',
    },
    {
        Name: 'Monir',
        Age: 20,
        Country: 'Bangladesh',
    }
];

console.log("List of person age 18 or above: \n");

for (let i =0 ; i<person.length; i++){
    const persons=person[i];
    if (persons.Age>=18){
        console.log("pernson #"+ (i+1));
        console.log("Name :", persons.Name); 
        console.log("Age :", persons.Age); 
        console.log("Country :", persons.Country);
    
    }

     
}
