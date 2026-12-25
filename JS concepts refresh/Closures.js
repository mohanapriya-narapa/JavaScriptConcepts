// function outer (){
//     let count=0;
//     return function inner(){
//         count++;
//         console.log(count);
//     }
// }
// const counter1=outer();
// const counter2=outer();
// counter1(); 
// counter1(); 
// counter2(); 
// counter1(); 
function createCounter(){
    let count=0;
    return {
        increment:function(){
            return count++;
        },
        decrement:function(){
            return count--;
        },
        getCount:function(){
            return count;
        }
    }
}
const counter=createCounter();
console.log(counter.increment());
console.log(counter.increment());
console.log(counter.getCount());
console.log(counter.decrement());
console.log(counter.getCount());
