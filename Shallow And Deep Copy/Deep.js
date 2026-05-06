const obj={
  name:"Sachin",
  class:"B.tech[C.S.E]",
  address:{
    state:"Himachal Pradesh",
    distt:"Kangra",
    teh:"Indora",
    po:"Bhogarwan"
  }
}

// const obj2=structuredClone(obj)
const obj2=JSON.parse(JSON.stringify(obj))
obj2.address.state="Punjab"

console.log(obj2)

console.log(obj)