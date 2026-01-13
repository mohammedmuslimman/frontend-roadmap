let x = 10;
let y = 3;
console.log(x + y); // 13
console.log(x - y); // 7
console.log(x * y); // 30
console.log(x / y); // 3.33
console.log(x % y); // 1
console.log(x ** y); // 1000
//----------------------------------------------------------------
let a = 5;
let b = "5";
console.log(a == b); // true (loose equality, type conversion happens)
console.log(a === b); // false (strict equality, no type conversion)
console.log(a > 4); // true
console.log(a <= 5); // true
console.log(a !== 5); // false (strictly equal)
//----------------------------------------------------------------
let xx = 10;
let yy = 5;
console.log(xx > 5 && yy < 10); // true (both conditions are true)
console.log(xx > 5 || yy > 10); // true (one condition is true)
console.log(!(xx > 5)); // false (negation of true)
//----------------------------------------------------------------
let age = 20;
let vote = age >= 18 ? "can Vote" : "can't Vote";
console.log(vote); // Output: Can vote
//----------------------------------------------------------------
console.log(typeof 42); // "number"
console.log([] instanceof Array); // true object instanceof constructor
//----------------------------------------------------------------
// [+ , - , * , ** , / , % , ++ , -- ]
// [+= , -= , *= , **= , /= , %= ]
// [== , ===(value and type) , != , !==(value and type) , > , < , >= , <= , ?]
// [&& (and) , || (or) , ! (not)]