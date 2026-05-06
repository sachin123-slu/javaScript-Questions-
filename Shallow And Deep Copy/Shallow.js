let obj={
  name:"Sachin Kumar",
  age:20,
  address:{
    state:"Himachal Pradesh",
    tehsil:"Indora",
    district:"Kangra",
    vill:"Rajgir",
  }
}
let obj1={...obj};//Shallow Copy (copy of object where only the first level is copied, while nested objects share the same reference)
obj1.address.vill="Bhogarwan"

console.log(obj1);