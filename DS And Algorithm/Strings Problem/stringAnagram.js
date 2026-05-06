//  String Anagram
//  "hello"=>"llheo"

//  condition
//  check length of string
//  String "hello"
//  {h:1,e:1,l:2,o:1}

function isAnagram(str1,str2){
  if(str1.length!=str2.length){
    return false;
  }
  let count={}
  for(let letter of str1){
    count[letter]=(count[letter]||0)+1;
    console.log(count[letter])
  }
  for(let items of str2){
    if(!count[items]){
      return false;
    }
    count[items]-=1
  }
  return true
}
 const cehckISAngram=isAnagram("hello","llheo")
 console.log(cehckISAngram)