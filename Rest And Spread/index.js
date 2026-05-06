//ES6
//Rest&Spread Operator


// Example=>Rest

function addNumber(a,b,c,...other){
  console.log(other)
  return a+b+c;

}
const result=addNumber(2,3,4,8,9,6,5);
console.log(result);
 
//Spread

const names=["sachin","sahil","rohit"];

function getName(name1,name2,name3){
  console.log(name1,name2,name3)
}

getName(names[0],names[1],names[2],names[3])
getName(...names)//best 
// getName(names)

//with object

var students={
  name:"sachin",
  age:"20",
  hobbies:["cricket","chess"],
}

const {age,...rest}=students; //object destructuring
console.log(rest)

//Spread

var newStudents={
  ...students,
  age:"29",
}

console.log(newStudents)