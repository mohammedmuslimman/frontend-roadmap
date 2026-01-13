/* Functions Declaration */
function printMe() {
  console.log("Printing...");
}
printMe();

function printParameter(parameter) {
  console.log(parameter);
}
printParameter("Argument");

const printMeVar = function () {
  console.log("Printing...");
};
console.log(printMeVar);
printMeVar(); // to get value of function you should put -> ()

const printParameterVar = function (parameterVar) {
  console.log(parameterVar);
};
printParameterVar("Argument");

function sumNumbers(num1, num2) {
  return num1 + num2;
}
sumNumbers(3, 5); // not get output
console.log(sumNumbers(3, 5));

function divide(num3, num4) {
  let result = num3 / num4;
  return result;
}
console.log(divide(20, 5));

/* Default parameter */
function calculator(num5, num6) {
  return 2 * (num5 + num6);
}
console.log(calculator(10)); // NAN

function calculator2(num7, num8 = 10) {
  return 2 * (num7 + num8);
}
console.log(calculator2(10)); // 40

/* Rest Parameters */
function collection(num9, ...num10) {
  console.log(num9);
  console.log(num10);
}
collection(5, 4, 3, 2, 1);

/* Nested function */
function big() {
  console.log("BIG");

  function small() {
    console.log("small");
  }
  small();
}
big();

/* closures */
function outer(out) {
  function inner(inn) {
    return out + inn;
  }
  return inner;
}
const results = outer(10);
console.log(results(11));

/* callback function */
function printFirstName(lastName) {
  return lastName();
}
function printLastName() {
  return "mohammed hamdy";
}
console.log(printFirstName(printLastName));
console.log(
  printFirstName(function () {
    return "mohammed hamdy";
  })
);

/* LIF & pure */
let welcome = "peace upon you";
(function (name) {
  console.log(`${welcome} ${name}`);
})("mohammed");

/* call stack */
function f1() {
  console.log("function1");
}
function f2() {
  console.log("function2");
  f1();
}
function f3() {
  console.log("function3");
  f2();
}
f3(); // execute f3 -> f2 -> f1

/* recursion */
function looping(i) {
  if (i === 0) {
    console.log(0);
    return;
  }
  console.log(i);
  looping(i - 1);
}
looping(5);
function factorial(fac) {
  if (fac === 1) {
    return fac;
  } else {
    return fac * factorial(fac - 1);
  }
}
console.log(factorial(5));
