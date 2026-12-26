function debounce(fn,delay){
let timer;
return function(query){
    clearTimeout(timer);
    timer=setTimeout(()=>fn(query), delay);
}
}
function search(query){
    console.log("searching for", query)
}
const debouncedSearch= debounce(search, 300);
debouncedSearch("a");
debouncedSearch("ab");
debouncedSearch("abc");

