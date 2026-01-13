/* if condition */
if (true) {
  console.log("execute");
}

if (false) {
  console.log("not execute");
}

if (true && false) {
  console.log("not execute");
}
if (true || false) {
  console.log("execute");
}

/* else statement */
if (false) {
  console.log("not execute");
} else {
  console.log("execute");
}

/* else if statement */
if (false) {
  console.log("not execute");
} else if (true) {
  console.log("execute");
} else {
  console.log("not execute");
}

/* switch condition */
const value = "mohammed";
switch (typeof value) {
  case "number": // this mean typeOf value === "number";
    console.log(`${value} is number`);
    break;
  case "string":
    console.log(`${value} is string`);
    break;
  case "boolean":
    console.log(`${value} is boolean`);
    break;
  default:
    console.log(`${value} is undefined | NULL`);
    break;
}

/* ternary  conditions*/
false
  ? console.log("not execute")
  : true
  ? console.log("execute")
  : console.log("not execute");

let result =
  10 === "10" ? "strict equal" : 10 == "10" ? "normal equal" : "not equal";
console.log(result);
