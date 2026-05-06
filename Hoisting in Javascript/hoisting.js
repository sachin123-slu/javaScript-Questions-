/* 1):>Hoisting is the javaScript behavious where the function and variable declaration is registered into the memory before the execution phase 
2):>var can be accesed but it shows the value is undefined,but in the case of let and const we cannot access the value untile we have not intiliaze it first in this we have to firstly intiliaze the value then we have acces that value this process is also called the temporal dead zone */


getName();
var a=5;
console.log(a);
function getName(){
  console.log("Hello World!");
}

var b=60;
console.log(b)




