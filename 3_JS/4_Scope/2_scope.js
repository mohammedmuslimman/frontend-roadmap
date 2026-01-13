//global scope , module scope , function scope , block scope

/* function scope -> local */
const me = 20;
function other() {
  const me = 21;
  console.log(me);
}
other();
console.log(me);

const one = 1; // global scope
function numbers() {
  const two = 2; // function scope
  console.log(one, two);
}
numbers();
// console.log(one , two); // two is not defined
//----------------------------------------------------------------
let four = 4; // global
const five = 5; // global
var six = 6; // global
function tryScope() {
  let one = 1; // local
  const two = 2; // local
  var three = 3; //local
  console.log(one, two, three, four, five, six);
}
tryScope();
//console.log(one); // is not defined
//console.log(two); // is not defined
//console.log(three); // is not defined
console.log(four, five, six);
//----------------------------------------------------------------
/* block scope -> local */
const three = 3;
if (true) {
  const three = "three";
  console.log(three);
}
console.log(three);

if (true) {
  const age = 20; // block scope
}
// console.log(age); // age is not defined
