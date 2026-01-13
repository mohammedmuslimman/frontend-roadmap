// JS Executing callStack(Synchronous or single threated) first and transition to asynchronous operations
//  Asynchronous :  way to handle tasks so that other tasks can be executed while waiting for the response of slow operations;

//1 - CALLBACKS: argument is function ,is Synchronous without setTimeout() , setInterval() ;
function executeAsynchronous(callback) {
  setTimeout(callback, 1000); // setInterval() loop function every time
  //mean wait out call stack 1 second, after 1 second if call stack is finished start execution if notFinished waiting until call stack finished
}
executeAsynchronous(() => {
  console.log("Asynchronous execution");
});


// 2-PROMISES : allow make asynchronous organized and clear and easy to read & understand , always Asynchronous;
new Promise((resolve, reject) => {
  let conditions = true;
  if (conditions) {
    setTimeout(resolve("success"), 3000);
  } else {
    setTimeout(reject("error"), 2000);
  }
})
  .then((result) => {
    console.log(result);
  })
  .catch((err) => {
    console.log(err);
  });

const one = new Promise((resolve, reject) => {
  let oneSuccess = true;
  if (oneSuccess) {
    resolve("one success");
  } else {
    reject("one error");
  }
});
const two = new Promise((resolve, reject) => {
  let twoSuccess = true;
  if (twoSuccess) {
    resolve("two success");
  } else {
    reject("two error");
  }
});
one
  .then((result) => {
    console.log(result);
    return two;
  })
  .then((result) => { // this hold the return of below/before  -> two.then
    console.log(result);
  })
  .catch((err) => {
    console.log(err);
  })
  .finally(() => console.log("chin is finished"));

// 4-JSON : Javascript Object Notion lightweight&easy format used for data exchange
const user = {
  name: "Mohammed",
  age: 21,
  isStudent: true,
};

const jsonFormat = JSON.stringify(user); // translate to JSON format
console.log(`JSON: ${jsonFormat}`);
const objectFormat = JSON.parse(jsonFormat); // translate to Object format
console.log(objectFormat);