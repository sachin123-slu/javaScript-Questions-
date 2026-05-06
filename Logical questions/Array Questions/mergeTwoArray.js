//merge two array without duplicate

const arr1=[1,2,2,3,4,4]
const arr2=[7,6,5,4,3,2]
const mergeArr=[...arr1,...arr2]
const dupMer=[...new Set(mergeArr)]
console.log(dupMer)

// const obj={
//   name:"Sachin",
//   age:20,
//   address:{
//     state:"Himachal pradesh",
//     village:"Rajgir"
//   }
// }

// const obj2=JSON.parse(JSON.stringify(obj))
// const obj2=structuredClone(obj)
// obj2.name="krish"
// obj2.address.state="Punjab"
// console.log(obj) 
// console.log(obj2)