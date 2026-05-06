const users = [
  {
    name: "Sachin",
    age: 20,
    profession: "Software Engineer",
  },
  {
    name: "Krish",
    age: 18,
    profession: "Student",
  },
];

// let exist = false;
// function isNameExist(name, users) {
//   for (let i = 0; i < users.length; i++) {
//     if (users[i].name === name) {
//       return (exist = true);
//     }
//   }
//    return false
// }
// const res=isNameExist("Krish",users);
// console.log(res) 

const isNameExist=(name,users)=>{
  const user=users.find((user)=>user.name===name)
  return Boolean(user)
}
const res=isNameExist("Sachin",users)
console.log(res)

// const isNameExist=(name,users)=>{
//   const user=users.some((user)=>user.name===name);
//   return user
// }

// const res=isNameExist("Sachin",users)
// console.log(res)