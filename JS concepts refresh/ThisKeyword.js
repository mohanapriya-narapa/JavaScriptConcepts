// const person= {
//     name:"john",
//     greet:function(){
//         console.log(this.name);
//     }
// }
// const anotherPerson={
//     name:"Mike",
//     greet:person.greet
// }
// person.greet();
// anotherPerson.greet();
const person ={
    name:"john",
    regular:function(){
        console.log(this.name);
    },
    arrow:()=>{
        console.log(this.name);
    }
};
person.regular();
person.arrow();