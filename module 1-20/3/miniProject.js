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
        Age: 22,
        Country: 'Bangladesh',
    },
    {
        Name: 'Monir',
        Age: 15,
        Country: 'Bangladesh',
    }
]

for (let i =0 ; i<person.length; i++){
    const persons=person[i];
    console.log("pernson #"+ (i+1));
    console.log("Name :", persons.Name); 
    console.log("Age :", persons.Age); 
    console.log("Country :", persons.Country); 
}
