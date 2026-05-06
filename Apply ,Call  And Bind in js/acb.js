// Apply,Call,Bind in Js

//problem statement

let userDetails = {
  name: "Sachin Kumar",
  Age: 21,
  Designation: "Software Engineer",
  printDetails: function () {
    console.log(this.name); //this in JavaScript refers to the object that is executing the current function. It is mainly used inside object methods to access the properties of the same object.
  },
};

userDetails.printDetails();

let userDetails2 = {
  name: "Sluriya",
  Age: 20,
  Designation: "Software Engineer",
};
console.log(userDetails2)


//function borrowing
//Using call(), we can use the function of one object with another object.
userDetails.printDetails.call(userDetails2);

let userDetails3 = {
  name: "anmol",
  Age: 18,
  Designation: "Software Engineer",
};
let printDetails = function (state,country) {
  console.log(this.name,"Himachal Pradesh","India");
};
printDetails.call(userDetails3,"Delhi","India");

// //Apply;=> In apply we can pass the list of arrays
printDetails.apply(userDetails3,["Delhi","India"]);

// //Bind:=> In bind we make a copy of the function and we can invoke it later

let newfun=printDetails.bind(userDetails,["Himachal Pradesh","India"]);
newfun();
