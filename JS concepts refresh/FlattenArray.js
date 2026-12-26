function flatten(nums){
    const result=[];
for(const item of nums)
{
if(Array.isArray(item))
{
    result.push(...flatten(item));
}
else{
    result.push(item);
}
}return result;
}
console.log(flatten([1, [2, [3, 4]], 5]));