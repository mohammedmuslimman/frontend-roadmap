function say(message) {
  console.log(message);
}
say("Peace be upon you.");

function compare(i, j) {
  return i > j ? `${i} is big` : i < j ? `${j} is big` : "both is equal";
}
console.log(compare(10, 10));
console.log(compare(1, 10));
console.log(compare(11, 10));

function inToCm(l) {
  return l * 2.54;
}
function cmToIn(l) {
  return l / 2.54;
}
function convert(f, l) {
  return f(l);
}

console.log(inToCm(10));
console.log(convert(cmToIn, inToCm(10)));
console.log(inToCm(cmToIn(10)));

let show = function () {
  console.log("anonymous functions");
};
let Show1 = () => console.log("anonymous functions1");
show();
Show1();

let result = function (a, b) {
  return a + b;
};
let result1 = (A, B) => A + B;
console.log(result(10, 10));
console.log(result1(10, 10));

function square(x) {
  // in stack x=y=10
  x += x; // in stack x=20
  return x;
}
let y = 10;
let S = square(y); // in stack  y=10 , S=20 ;
console.log(square(y));

let person = {
  name: "mohammed",
  age: 20,
};
function funObj(obj) {
  obj = { name: "mahmoud", age: 0 };
  console.log(obj.name);
}
funObj(person);

// function sum(n) {}
// sum(3); // not output
// console.log(sum(3)); // undefined

function chars(str, i) {
  console.log(str[i]);
  if (i < 0) {
    return;
  } else {
    return chars(str, i - 1);
  }
}
let char = "mohammed";
chars(char, char.length - 1);

function muslim(m = "muslim") {
  return "i am " + m;
}
console.log(muslim());

function un(u) {
  console.log(u);
}
un(); //undefined
un(undefined); //undefined
un("Peace be upon you."); //muslims

function say1(Message) {
  Message = typeof Message !== "undefined" ? Message : "Peace be upon you.";
  console.log(Message);
}
say1(); // undefined so will execute else condition 

let taxRate = () => 0.1;
let getPrice = (price, tax = price * taxRate()) => price + tax;
console.log(getPrice(10));
