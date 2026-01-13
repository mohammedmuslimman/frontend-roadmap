"use strict";
let myName = "mohammed";
let myAge = 21;
let isActive = false;
let numbers = [1, 2, 3, 4];
let names = ["mohammed", "hamdy"];
let person = {
  myName: "mohammed",
  myAge: 25,
};
function greet(yourName) {
  console.log(`peace upon you ${yourName}`);
}
greet(myName);
const variable = "default variable";
// التعدادات (Enums): لتحديد مجموعة من القيم الثابتة.
var Color;
(function (Color) {
  Color["Red"] = "#ff0000";
  Color["Green"] = "#00ff00";
  Color["Blue"] = "#0000ff";
})(Color || (Color = {}));
let changeColor = Color.Red;
console.log(changeColor);
let myObj = {
  otherName: "mohammed",
  otherAge: 25,
  welcome(funcName) {
    return `Hello ${funcName}, welcome to our website!`;
  },
};
let tuple = ["mohammed", 21, true];
let id = 123;
