//Prototype = sharing properties and functions between objects.

/*const obj=new Object({
  name:"Sachin",
})
const obj=new obj();
const obj={
  name:"Sachin Sluriya"
}
*/

const obj=new Object({
  name:"Sachin",
  getName:function(){
    return this.name
  },
  getRoll:function(){
    return this.roll;

  }
})

//console.log(obj);

const obj2={
  roll:1,
  __proto__:obj,
}

//console.log(obj2.getRoll())

const obj3={
  class:"B.TECH",
  __proto__:obj2
}

//console.log(obj3)

const array=["Sachin"];
console.log(array);

const object=new Object();
console.log(object)

const array1=new Array();
console.log(array1);

//making our prototype
Array.prototype.show=function(){
  return this;
}
const state=["Himachal Pradesh"];
console.log(state.show());

//convert array into obj by creating our own method

Array.prototype.convertIntoObject=function(){
  let newObj={};
  this.forEach(element=>{
    newObj[element]=element;
  })
  return newObj;
}

console.log(state.convertIntoObject())

function MyPrototype(name){
  this.name=name
}
const myProto=new MyPrototype("Sandhya");
console.log(myProto)