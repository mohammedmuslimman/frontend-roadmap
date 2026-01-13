let numbers = [1, 2, 3, 4, 5];

numbers.forEach((element) => console.log(element));
numbers.forEach((element,index) =>
  console.log(`the index ${index} have a value ${element}`)
);
numbers.forEach((element, index, arr) =>
  console.log(`the index ${index} have a value ${element} in the array ${arr}`)
);

let sum = 0;

numbers.forEach((ele) => {
  sum += ele;
});
console.log(`the sum of numbers is ${sum}`);

// It does not return a new array and cannot be broken or exited early.
// map , filter , reduce return a new array.
// It’s useful for (logging or modifying the array.
const objects = {
  name1: "mohammed",
  age1: 21,
  country: "Egypt",
  nestedObjects: {
    address: "???",
    city: "???",
  },
};

let {
  name1,
  age1,
  country,
  nestedObjects: { address, city },
} = objects;
//----------------------------------------------------------------
let fruits = ["apple", "banana", "orange"];

fruits.forEach((fruit) => {
  console.log(fruit);
});
// Output:  apple
//          banana
//          orange

fruits.forEach((fruit, index) => {
  console.log(`the index ${index} is ${fruit}`);
});
// Output:  the index 0 is apple
//          the index 1 is banana
//          the index 2 is orange
