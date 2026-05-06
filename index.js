

function removeDuplicate(arr){

  for(let num of arr){
    for(let i=0;i<arr.length;i++){
      for(let j=i+1;j<arr.length;j++){
        if(arr[i]===arr[j]){
          console.log(arr[i])
        }
      }
    }
  }

}
removeDuplicate([1,2,3,4,5,2,3,1]);