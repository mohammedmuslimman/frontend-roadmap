//  { block scope without var }
// { function scope }
// global scope

function functionName() { //function scope 
  let one = 1;
  const two = 2;
  var three = 3;
  console.log(one, two, three);
}
functionName();
// console.log(one); local
// console.log(two); local
// console.log(three); local
//----------------------------------------------------------------
for ( // block scope without var
  var number = 4;
  number < 10;
  number++ 
){}
  console.log(number); //10 , not local
//----------------------------------------------------------------
let one = 1;
const two = 2;
var three = 3;

function functionName2() {
  console.log(one);
  console.log(two);
  console.log(three);
}
functionName2();

for (; one < two; one++) {
  console.log(one);
  console.log(two);
  console.log(three);
}
