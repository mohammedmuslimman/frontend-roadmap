const multiLine = `This is a string
that spans multiple lines.`;
console.log(multiLine);
// Output:  This is a string
//          that spans multiple lines.
//----------------------------------------------------------------
const name = "Mohammed";
const age = 21;
const greeting = `welcome, my name is ${name} and I am ${age} years old.`;
console.log(greeting);
// Output: welcome, my name is Mohammed and I am 21 years old.
//----------------------------------------------------------------
const sum = `The sum of 2 and 3 is ${2 + 3}.`;
console.log(sum);
// Output: The sum of 2 and 3 is 5.
//----------------------------------------------------------------
function multiply(a, b = 1) {
  return a * b;
}
console.log(multiply(5)); // Output: 5 (b takes default value 1)
console.log(multiply(5, 2)); // Output: 10 (b takes value 2)
//----------------------------------------------------------------
function test(x = 10) {
  return x;
}

console.log(test(undefined)); // Output: 10 (default is used)
console.log(test(null)); // Output: null (default is NOT used)
console.log(test(0)); // Output: 0 (default is NOT used)
//----------------------------------------------------------------
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];
console.log(combined); // Output: [1, 2, 3, 4, 5, 6]

const newArr = [0, ...arr1, 4];
console.log(newArr); // Output: [0, 1, 2, 3, 4]
//----------------------------------------------------------------
const obj1 = { name: "Mohammed", age: 21 };
const obj2 = { age: 25, city: "?" };
const updated = { ...obj1, ...obj2 };
console.log(updated); // Output: { name: 'Mohammed', age: 30, city: '?' }
//----------------------------------------------------------------
function example(a, b, ...others) {
  console.log(a); // First argument
  console.log(b); // Second argument
  console.log(others); // All remaining arguments in an array
}

example(1, 2, 3, 4, 5);
// Output: 1
//        2
//        [3, 4, 5]
example(1, 2);
// Output: 1
//        2
//       []
