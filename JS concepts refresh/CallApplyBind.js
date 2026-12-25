const person1={name:"john"};
const person2={name:"Mike"};
function greet(city,country){
    console.log(this.name,city,country);
}
greet.apply(person1, ["Dallas", "USA"]);
greet.call(person2, "D", "U");
const greet2=greet.bind(person1, "Dallas");
greet2("usa");
