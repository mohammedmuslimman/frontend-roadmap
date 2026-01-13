let functionName = () => {
  return "Peace be upon you.";
};
console.log(functionName());

let welcome = (name) => `peace upon you ${name}`;
console.log(welcome("mohammed"));

let sum = (numberOne, numberTwo) => { 
  return numberOne + numberTwo;
};
let sub = (numberOne, numberTwo) => numberOne - numberTwo;

console.log(sum);
console.log(sum(3, 5));
console.log(sub);
console.log(sub(3, 5));
