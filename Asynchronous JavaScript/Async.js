//Async js Programming
//Callbacks,promises,Async & Await

const datas = [
  {
    name: "Sachin",
    profession: "Software Engineer",
  },
  {
    name: "Aryan",
    profession: "Software Engineer",
  },
];

function getDatas() {
  setTimeout(() => {
    let output = "";
    datas.forEach((data, index) => {
      output += `<li>${data.name}</li>`;
    });
    document.body.innerHTML = output;
  }, 1000);
}

function createData(newData) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      datas.push(newData);
      let error = false;
      if (!error) {
        resolve();
      } else {
        reject("nothing is good");
      }
    }, 2000);
  });
}


/*createData({ name: "Vivek", profession: "Software Engineer" })
.then(getDatas)
.catch(err=>console.log(err));*/

async function start(){
  await createData({ name: "Vivek", profession: "Software Engineer" });
  getDatas();
}

start();
