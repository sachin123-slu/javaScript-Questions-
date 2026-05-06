 // Closures
 // When inner function remember the outer function variable ,this is called the closure


var sum=function(a){
  console.log("nice"+ a)
var c=4; 
 
  return function(b){
    return a+b+c;
  }

}
var store=sum(5);
console.log(store(5))

// In this example we have the outer function sum so we have stored the sum into the store variable then out outer function execute it hold the value 5 then it execute it goes to function(a) and it becomes function(5) after that console.log(nice5) 

var sum=function(a,b,c){
  return{
    getSumTwo:function(){
      return a+b;
    },
    getSumThree:function(){
      return a+b+c; 
    }
  }
}
var store=sum(2,3,4);
console.log(store.getSumTwo())
console.log(store.getSumThree())


