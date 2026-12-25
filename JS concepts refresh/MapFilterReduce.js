const nums=[1,2,3,4];
//  nums.map(n=>n*2);
//  console.log(nums)
//  nums.filter(n=>n%2===0)
//  console.log(nums)
//  nums.reduce((acc,cur)=>acc+cur,0)
//  console.log(nums)
const sum= nums.reduce((total,num)=>{
    if(num%2==0)
    {
        total=total+num
    }
    return total;
}, 0)
console.log(sum);
const largestNum=nums.reduce((large,num)=>{
return Math.max(large,num )
});
console.log(largestNum)