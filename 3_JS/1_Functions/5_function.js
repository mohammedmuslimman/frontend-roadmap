function multiply(numberOne, numberTwo) {
  console.log(numberOne * numberTwo);
}

console.log(multiply(3, 5)); // 15 and undefined
multiply(3, 5); // 15

function addition(numberOne, numberTwo) {
  return numberOne + numberTwo;
}

console.log(addition(3, 5)); // 8
addition(5, 5); // not output

function division(numberOne, numberTwo) {
  return numberOne / numberTwo;
  // console.log("never will run because below return")
  // let local="local";
}

let divisionOne = division(3, 5);
console.log(divisionOne);
// console.log(local);

function sayWelcome(name, secondName) {
  console.log(`peace upon you: ${name} ${secondName}`);
}

sayWelcome("mohammed", "hamdy");
