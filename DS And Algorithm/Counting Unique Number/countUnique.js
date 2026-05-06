//[1,1,2,2,3,4,4,5,6,7,8,8]
//o utput=>8

function uniqueCount(array){
  for(let i=0;i<array.length;i++){
    for(let j=1;j<array.length;j++){
      if(array[i]==array[j]){
        j++;
      }
      else{
        array[i]=array[j]
      }
    }
  }

}
const result=uniqueCount([1,1,2,2,3,4,4,5,6,7,8,8])
console.log(result)