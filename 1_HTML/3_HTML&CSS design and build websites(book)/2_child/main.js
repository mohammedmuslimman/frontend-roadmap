document.write("hello JS  in my website");
console.log("hello world");
console.log(typeof "10");
console.log(typeof 10);
console.log(typeof true);
console.log(typeof false);
console.log(typeof x);
var x;
x = 10;
console.log(x);
let y;
y = 20;
console.log(y);
const z = 30;
console.log(z);
var x = 15;
console.log(x);
console.error("let y =25;");
console.log(x + y);
console.log("x" + " " + "y");
console.log(`the x = ${x} and y = ${y} the addition = ${x + y}`);
console.log(x - y);
console.log(x * y);
console.log(x / y);
console.log(x % y);
console.log(x ** y);
console.log((x += 10));
console.log(++y);
console.log(typeof +"4");
console.log(typeof Number("4"));
console.log(Number.MAX_VALUE);
console.log(Number.MIN_SAFE_INTEGER);
console.log(Number.isSafeInteger(4343434));
console.log(Number.isInteger("4"));
console.log(Math.sqrt(9));
console.log(Math.min(10, 20, 30));
let zakah = prompt("write your money to get your zakah");
window.alert(0.025 * zakah + "جنيه");
let name = "mohamed ";
console.log(name.repeat(10));
console.log(name.length);
console.log(name[0]); // index start from zero
console.log(name.indexOf("m"));
console.log(name.indexOf("m", 2));
console.log(name.lastIndexOf("m"));
console.log(name.slice(0, 3));
console.log(name.slice(3));
console.log(name.split());
console.log(name.split("m", 1));
console.log(name.split(""));
console.log(name.startsWith("m"));
console.log(name.endsWith("d"));
var names = ["mohamed", "hamdy", "mahmoud"];
console.log(names[0] + " " + names.length);
names[0] = "liGn0t0";
console.log(names[0]);
names.unshift("mohamed");
names.push("medo");
console.log(names);
names.shift();
names.pop();
console.log(names);
//splice(start,count,add,add,.....)
//slice(start,end)
names.splice(0, 1);
console.log(names);
names.splice(0, 0, "mohamed", "liGn0t0");
console.log(names);
console.log(names.includes("liGn0t0", 1));
console.log(names.reverse());
console.log(names.sort());
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
arr1.concat(arr2);
console.log(arr1);
console.log(arr1.join("_"));
console.log(3 == 3);
// let input_email = prompt("enter to check the email");
// let email = "lignt03@gmail.com";
// console.log(input_email == email);
// // == values  , === values and datatype
console.log(3 != 3);
const num1 = 10;
const num2 = 20;
if (num1 < num2) {
  console.log(`${num2} is greater than ${num1}`);
} else if (num1 > num2) {
  console.log(`${num1} is greater than ${num2}`);
} else {
  console.log("two number is equal");
}
//other way
num1 < num2
  ? console.log(num2 + " is greater than" + num1)
  : num1 > num2
  ? console.log(num1 + " is greater than" + num2)
  : console.log("two numbers is equal");
// let num_ = prompt("enter number");
// switch (num_) {
//   case 10:
//     console.log("ten");
//     break;
//   default:
//     console.log("number");
// }
for (var i = 0; i < 20; i += 2) {
  console.log(i);
}
for (var n = 10; n >= 0; n -= 2) {
  console.log(n);
  if (n == 5) {
    break;
  }
}
var _ = 0;
while (_ < 20) {
  _++;
  if (_ % 2 == 0) {
    continue;
  }
  console.log(_);
}
function fun(name_) {
  console.log("hello " + name_);
}
fun("mohamed");
let hello = function (name__) {
  console.log("hello " + name__);
};
hello("liGn0t0");
function numbers(...numbers_) {
  console.log(numbers_);
}
numbers(1, 2, 3);
let car = {
  name_car: "liGn0t0",
  model: 2030,
};
console.log(car.name_car);
