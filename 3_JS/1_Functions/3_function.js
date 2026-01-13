function multiply(a, b) {
  //(parameter1, parameter2)
  console.log(a * b);  
}
multiply(5, 7); //(argument1, argument2)
console.log(multiply(5, 7)); //(argument1, argument2)
//----------------------------------------------------------------
function divide(a, b) {
  return a / b; // return: stop the function and return the value
}
console.log(divide(5, 7));
//----------------------------------------------------------------
console.log(add(5, 7)); // hosting function
function add(a, b) {
  return a + b;
}
//----------------------------------------------------------------
function A(a, b) {
  // nested function
  function B(c) {
    return c ** c;
  }
  return B(a) - B(b); // (1 ** 1) - (2 ** 2) = -3
}
console.log(A(1, 2));
//----------------------------------------------------------------
function one(a) {
  // multiply nested function
  function two(b) {
    function three(c) {
      console.log(a + b * c); // (b * c) first , then + a
    }
    three(3);
  }
  two(5);
}
one(7);
//----------------------------------------------------------------
const minus = function (a, b) {
  return a - b;
};
console.log(minus(5, 7));
//----------------------------------------------------------------
function list(_arr) {
  // arguments object
  console.log(arguments[0]);
  console.log(arguments[1]);
  console.log(arguments[2]);
}
list("mohammed", "hamdy", "abo Muslim");
//----------------------------------------------------------------
function func1(a, b = 7) {// default parameter
  return a + b;
}
console.log(func1(5));
//----------------------------------------------------------------
function func2(a, ...b) {//rest parameter should the one and last
  console.log(a);
  console.log(b);
}
func2(1, 2, 3, 4, 5);
//----------------------------------------------------------------
// const func3 = function(a,b) {
//   console.log(a , b);
// } 
const func3 = (a, b) => { // arrow function
  console.log(a, b);
};
func3(5, 7);
//----------------------------------------------------------------
