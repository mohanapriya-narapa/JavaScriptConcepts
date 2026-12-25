const result=new Promise(resolve=>{
setTimeout(()=>resolve("Done"),10000)
});
result.then(value=>console.log(value));