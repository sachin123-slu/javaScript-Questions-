//...Usecases
//1. Write code to get array of names from given array of users
//2. Get back only active users
//3. Sort user by age descending

const users = [
  {
    id: 1,
    name: "Ajay",
    isActive: true,
    age: 20,
  },
  {
    id: 2,
    name: "Akash",
    isActive: true,
    age: 18,
  },
  {
    id: 3,
    name: "Fraz",
    isActive: true,
    age: 34,
  },
  {
    id: 4,
    name: "Vipin",
    isActive: false,
    age: 30,
  },
];

console.log(users)

// Solution 1-level 1
const names=[];
// for(i=0;i<users.length;i++){
//   if(users[i].isActive){
//   names.push(users[i].name)
//   }
// }
// console.log(names)

//Solution 2-level 2
 
users.forEach((user)=>{
  names.push(user.name)
})
console.log(names)


// The map() method returns a new array, whereas the forEach() method does not return the array.
// The forEach() method is similar to the for loop, but it does not have a return value.
// The map() method is similar to the forEach() method, but it returns a new array

//Solution 3-Level 3

const name1=users.filter((user)=>user.isActive).map((user)=>user.name)
console.log(name1);

//Sort uses utf 18 

users.sort((user1,user2)=>user1.age<user2.age?1:-1);
console.log(users)

//this example shows the understanding of the candidate the how can he acces the different -different element into the object .FIrstly In this we use the for loop for the accessing the value in this loop we give the initial stae of i and we increment till them item is < lenght.,The another way is we use the forEach forEach is simple like the forloop but it does not have the return vslue and it is simple to use as compare to the for loop .,And another method is by using the map method method gives the new array and it is similar to the forEach method , The difference is forEach not return the new array on the other hand map return new array.