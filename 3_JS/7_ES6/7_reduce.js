const numbers = [1, 2, 3, 4, 5];

let sum = numbers.reduce(
  (accumulator, currentValue) => accumulator + currentValue,
  0
); // 0 is the initial value of accumulator

console.log(`the sum of numbers is ${sum}`);
