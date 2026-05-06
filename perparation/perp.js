new Promise((res,rej)=>{
  console.log("hello")
  res("Now you can check data")
}).then((data)=>{
  console.log(data)
}).catch((error)=>{
  console.log("promise rejected")
})