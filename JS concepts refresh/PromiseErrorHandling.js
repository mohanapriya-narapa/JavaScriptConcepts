const result=new Promise((resolve,reject)=>{
setTimeout(()=>reject(new Error("Request failed")),1000);
});
result.then(value=>console.log(value))
.catch(error => console.log(error.message));