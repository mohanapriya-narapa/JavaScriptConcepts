const profile=new Promise(resolve=>{
    setTimeout(()=>resolve("Priya"), 150);
})
const orders=Promise.resolve(["Order #1"]);
const failedOrders=new Promise((resolve,reject)=>{
    setTimeout(()=>reject(new Error("Orders unavaialble")), 30);
})
const requestsWithFailure = [profile, failedOrders];
// // any uses the first success. 
// Promise.any(requestsWithFailure)
//     .then(result => console.log("any success", result))
//     .catch(error => console.log("any error", error.message));
// // race uses the first outcome. Here, failedOrders rejects first.
// Promise.race(requestsWithFailure)
//     .then(result => console.log("race success", result))
//     .catch(error => console.log("race error", error.message));
// // allSettled waits for every outcome, including failures.
// Promise.allSettled(requestsWithFailure).then(results => {
//     console.log("allSettled", results);
// });
// // all waits for every success and gives back results in input order.
// Promise.all([profile, orders])
//     .then(results => console.log("all success", results))
//     .catch(error => console.log("all error", error.message));
Promise.all(requestsWithFailure)
    .then(results => console.log("all success", results))
    .catch(error => console.log("all error", error.message));