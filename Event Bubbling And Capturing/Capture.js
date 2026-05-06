//Event Bubbling & Capturing
//Stop Propagation, Immediate propagation & prevent default

//Event bubbling means  to parent 
// In this data travel from the child to parent

//in this data passing from the parent to child .In this example we have the html code where we wrap the button into the div and div is the parent element and we add the eventListener  on it and in this a child element button , when we  hit the child button it automatically hit the eventListener where we add it in the parent element so this is called the Event Bubbling.

var div=document.querySelector("div");
var button=document.querySelector("button");
div.addEventListener("click",()=>{
  console.log("div");
})
button.addEventListener("click" ,()=>{
  console.log("how are you")
})
 

//Event capturing :=> Parent to Child (by using true)
// We can achieve the event capturing by using the true in this example we add the true into the event listener so when we hit the button first parent element envoke and return the value and then child component return the value .So in event capturing data proces is taken down form parent to child

var div=document.querySelector("div");
var button=document.querySelector("button");
div.addEventListener("click",()=>{
  console.log("div");
},true)
button.addEventListener("click" ,()=>{
  console.log("how are you")
},true)

//Stop Propagation
//We want to stop the the propagation means you do not want that your event propagate to the parent element to avoid this you use the Stop Propagation

var div=document.querySelector("div");
var button=document.querySelector("button");
div.addEventListener("click",()=>{
  console.log("div");
})
button.addEventListener("click" ,(event)=>{
  event.stopPropagation(); 
  console.log("how are you")
})


//Immediate Propagation
//used for adding the multiple listener than you use the stopPropagation 

var div=document.querySelector("div");
var button=document.querySelector("button");
div.addEventListener("click",()=>{
  console.log("div");
})
button.addEventListener("click" ,()=>{
  console.log("how are you")
})
button.addEventListener("click" ,(event)=>{
  event.stopImmediatePropagation();
  console.log("Button@")
})

//Prevent Default 
//Used for prevent the default behaviour of the element

var a=document.querySelector("a");
a.addEventListener("click",(event)=>{
  event.preventDefault();

}) 
