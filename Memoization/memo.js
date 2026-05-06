//Memoization is an optimization technique that can be used to reduce time consuming calculation by saving previous input to something called cache and returning the result from it 

let sum=0;
const calc=(n)=>{
  for(let i=0;i<=n;i++){
    sum+=i
  }
  return sum;
} 


const res=calc(5)
console.time();
console.log(res);
console.timeEnd();