// Map, Set, WeakSet, WeakMap
"use strict"


//set
//It contains only unique value
//Object constructor 

// let myArray = [1,2,3,4]
// let obj = new Set(myArray);
// obj.add(5);
// obj.add(5);

// obj.delete(5)
// console.log(obj);
// var obj1 = {name:"Ajay"}
// obj.add(obj1)
// console.log(obj)
// console.log(obj.has(2));

// for(let new1 of obj){
//   console.log(new1)
// }

// obj.forEach((element)=>{
//   console.log(element);
// })

//map - > Key - > values 

// let myMap = new Map([["ai", "Sachin"], ["a2", "Ajay"]]);
// myMap.set("a2", "Sachin")
// // myMap.delete("a2")
// console.log(myMap.get("a2"))
// for (let [key, value] of myMap) {
//   console.log(`keys,${key}, value ${value}`)
// }

// myMap.forEach((key,value)=>{
//   console.log(key, value )
// })

//WeakSet 
// Only store object 
//it can't be iterated


// let ws = new WeakSet();
// var ob1= {"name":"Tiger"};
// var ob2 = {}
// ws.add(ob1)
// ws.add(ob2)
// console.log(ws.has(ob1))

//WeakMap 
let wm = new WeakMap();
var obj1 = {"name":"Sachin"};
var obj2 = {};
wm.set(obj1, "Private");
wm.set(obj2, "Private Data");
console.log(wm);
