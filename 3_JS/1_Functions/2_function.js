greet("mohammed"); // Output: peace upon you, mohammed!      hosting
function greet(name) {
  console.log("Peace be upon you , " + name + "!");
}

// greet1('Ahmed'); // TypeError: greet is not a function
const greet1 = function (name) {
  console.log("Peace be upon you , " + name + "!");
};

const welcome = (name) => {// parameter
  console.log("Peace be upon you , " + name + "!");
};

welcome("mohammed"); // argument

const add = (a, b) => a + b;
// const add = function(a, b) {
//     return a + b;
//   }

console.log(add(3, 5)); // Output: 8

function outerFunction() {
  let outerVariable = "I am outside!";

  function innerFunction() {
    console.log(outerVariable); // innerFunction can access outerVariable
  }

  return innerFunction;
}
const closure = outerFunction();
closure(); // Output: I am outside!

function outerFunction1() {
  let counter = 0; // `counter` is a private variable

  function incrementCounter() {
    counter++; // `incrementCounter` has access to `counter`
    return counter;
  }

  return incrementCounter; // Returning the inner function
}

const increment = outerFunction1();
console.log(increment()); // Output: 1
console.log(increment()); // Output: 2
console.log(increment()); // Output: 3
