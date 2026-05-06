const callFun=(name,callback)=>{
  console.log("Hello",name);
  callback()}

const sayhello=()=>console.log("How are You?")

callFun("Sachin",sayhello)