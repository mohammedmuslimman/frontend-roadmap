// for loop: Ideal when you know how many times to repeat.
// while loop: Ideal when you don't know how many times.
// for...in loop: Used to iterate over the properties of an object.
// for...of loop: Used to iterate over the values of iterable objects like arrays, strings, and collections.
// break: Exits the loop early.
// continue: Skips the current iteration

for (let i = 0; i < 5; i++) {
  console.log(i);
}
// Output: 
//  0
//  1
//  2
//  3
//  4
//----------------------------------------------------------------
let i = 0;
do {
  console.log(i);
  i++;
} while (i < 5);
// Output: 
//  0
//  1
//  2
//  3
//  4
//----------------------------------------------------------------
let person = {
  name: "mohammed",
  age: 20,
  city: "?",
};

for (let key in person) {
  console.log(key + ": " + person[key]);
}
// Output:  
//          name: mohammed
//          age: 20
//          city: ?
//----------------------------------------------------------------
let fruits = ["apple", "banana"];
for (let fruit of fruits) {
  console.log(fruit);
}
// Output:
//          apple
//          banana
//----------------------------------------------------------------
let str = "mohammed";
for (let char of str) {
  console.log(char);
}
// Output:  
//          m
//          o
//          h
//          a
//          m
//          m
//          e
//          d
//----------------------------------------------------------------
for (let i = 0; i < 5; i++) {
  if (i === 3) {
    break; // Exit loop when i is 3
  }
  console.log(i);
}
// Output: 
//           0
//           1
//           2

for (let i = 0; i < 5; i++) {
  if (i === 2) {
    continue; // Skip the iteration when i is 2
  }
  console.log(i);
}
// Output: 
//          0
//          1 
//          3 
//          4
