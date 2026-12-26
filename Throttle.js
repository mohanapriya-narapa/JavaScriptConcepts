function throttle(fn, limit)
{
let last =0;
return (...args)=>{
    const now= Date.now();
    if(now-last>=limit)
    {
        last=now;
        fn(...args);
    }
}
}
const log=throttle(console.log, 1000);
log("A");
log("B");
setTimeout(()=>log("C"), 1100);