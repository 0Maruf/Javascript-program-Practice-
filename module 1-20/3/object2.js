const person ={
    name:'Ruhul',
    age: 18,
    isStudent: true,
    greet:function(){
        console.log("Hello , my name is "+ this.name);
        console.log("Hello , my age is "+ this.age);
        console.log("Hello , my identity is "+ this.isStudent);
    }
};
console.log("Name:",person.name);
console.log("age:",person.age);
console.log("isStudent:",person.isStudent);

// new properties added 
person.country='Bangladesh';
console.log("country is :", person.country);



person.greet();