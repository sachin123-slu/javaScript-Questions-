//use case

// 1 Check if the user with same name exist 
// 2 Adding element to array
// 3 Remove deuplicate element into array 
// 4 concatinate the array

// What we learn ... Set object, Includes(),some(),push(),reduce(),find(),findIndex(),concat()

const users=[{
  id:1,
  name:"Ajay",
  isActive:true,
  age:24
},
{
  id:2,
  name:"Sachin",
  isActive:true,
  age:20,
},
{
  id:3,
  name:"Faraz",
  isActive:true,
  age:34
},
{
  id:4,
  name:"Vipin",
  isActive:false,
  age:30,
}]

// 1 Check is User with same name exists

//level 0

// const isNameExist=(name,users)=>{
//   let exist=false

//   for(let i=0;i<users.length;i++){
//     if(users[i].name===name){
//       exist=true
//     }
//   }
//   return exist;
// }

// Level 1=>Solution

// const isNameExist=(name,users)=>{
//   const user=users.find((user)=>user.name===name)
//   return Boolean(user)
// } 

// Level 2=> Solution

// const isNameExist=(name,users)=>{
//   const index=users.findIndex((user)=>user.name===name)
//   return index>=0
// }

// Level 3=> Solution


// const isNameExist=(name,users)=>{
//   const user=users.some((user)=>user.name===name)  //Some return bollean value if matches then true if not return false
//   return user
// }

// Step 2 Adding element to array

// const arr=[1,2]
// const append=(arr,element)=>{
//   return [...arr,element]
  
  // arr.push(element);
  // return arr;
// }
// const newArr=append(arr,7);
// console.log(newArr)

// console.log(append(arr,5))
// console.log(arr)

// 3 Remove Duplicates from the Array
// The set object is a built in javascript data structure that allow you to stored unique value to any type
//the Spread operator is used to expand the array into individual arguments
// the includes method is used to check if it already exist in the unique element array.

//level 0
// const arr=[1,2,3,3,4,4,5]
// function uniqueArray(){
//   const uniqueElement=[];
//   arr.forEach((ele)=>{
//     if(!uniqueElement.includes(ele)){
//       uniqueElement.push(ele)
//     }
//   })

//   return uniqueElement
// }

// console.log(uniqueArray(arr))

// level 1

// const arr=[1,2,3,3,4,4,5]
// function uniqueArray(arr){
//   return [...new Set(arr)]

// }
// console.log(uniqueArray(arr))

//level 2

// const arr=[1,2,3,3,4,4,5]

// function uniqueArr(arr){
//   return arr.reduce((acc,ele)=>{
//     return acc.includes(ele)?acc:[...acc,ele]
    
//   },[])
// }

// console.log(uniqueArr(arr))

// Concate the Array

// const mergeArray=(arr1,arr2)=>{

//   return arr1.concat(...arr2)

  // return [...arr1,...arr2]
  // arr1.push(...arr2)
  // return arr1

// }

// const arr1=[1]
// const arr2=[2,3]
// const result =mergeArray(arr1,arr2)
// console.log(result,arr1,arr2)