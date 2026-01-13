alert("peace be upon you muslims");
// let myName;
// myName=mohammed;
// const myName ; myName = mohammed   -> error
// string , number , boolean , null , undefined
const myName = "mohammed";
const age = 20;
const Age = 20.5;
const isMuslim = true;
const x = null;
let y; // undefined cont y; error

console.log(
  typeof myName,
  typeof age,
  typeof Age,
  typeof isMuslim,
  typeof x,
  typeof y
);
console.log("my myName is " + myName + " and my age is " + age);
console.log(`my myName is ${myName} and my age is ${age}`);
console.log(`the length of myName is ${myName.length}`); // .property   .method()
console.log(
  `myName toUpperCase() ${myName.toUpperCase()} toLowerCase() ${myName.toLowerCase()}`
);

let str = "browser , html , css , JS";

console.log(str.split(" , ")); // [browser,html,css,Js]

const arr = ["mohammed", 20, "Muslim"];

console.log(arr);
console.log(arr[0], arr[1], arr.at(-1));

arr.push("last");
arr.unshift("first");
arr.pop();
arr.shift();

console.log(arr);
console.log(Array.isArray(arr));
console.log(arr.indexOf("Muslim")); // if index is not exist will return  -1

const me = {
  firstName: "mohammed",
  lastName: "abo muslim",
  goals: ["Quran", "frontend developer", "calisthenics"],
  brothersAndSisters: {
    brother: "mahmoud",
    sisters: ["", "", ""],
  },
};
me.parents = {
  father: "hamdy",
  mother: "",
};
const {
  firstName: fName,
  lastName: lName,
  parents: { father, mother },
} = me;
const collage = [
  { id: 621219, name: "mohammed hamdy", group: "third" },
  { id: 621043, name: "mahmoud hamdy", group: "third" },
];

console.log(me.brothersAndSisters.brother, father, lName);
console.log(collage[0].id);

let loop = 1;
while (loop <= 10) {
  console.log(`while loop : ${loop}`);
  loop++;
}
for (let loop = 1; loop <= 10; loop++) {
  console.log(`for loop : ${loop}`);
}
for (let value of arr) {
  console.log(value);
}
for (let indexes in arr) {
  console.log(indexes);
}

const arr1 = [2, 4, 6, 8, , 10];
arr1.forEach((value, indexes, all) => {
  console.log(value);
});

const doubleArr1 = arr1.map((value) => {
  return value * 2;
});
console.log(doubleArr1);

const filterArr1 = doubleArr1.filter((value) => {
  return value < 20;
});
console.log(filterArr1);

const reduceSumDoubleArr1 = doubleArr1.reduce((evenValues, oddValues) => {
  return evenValues + oddValues;
});
console.log(reduceSumDoubleArr1);

if (age > 18) {
  // "18" == 18 compare values . "18" !== 18 compare values and types
  console.log("you are man");
}
let num1 = Math.random(),
  num2 = Math.random();
if (num1 > num2 || num2 < num1) {
  // or execute when one of expression is true
  console.log(`${num1} greater than ${num2}`);
} else if (num1 < num2 && num2 > num1) {
  // and execute when all expression is true
  console.log(`${num1} smaller than ${num2}`);
} else {
  console.log(`${num1} equal ${num2}`);
}
let short =
  num1 > num2 || num2 < num1
    ? `${num1} greater than ${num2}`
    : num1 < num2 && num2 > num1
    ? `${num1} smaller than ${num2}`
    : console.log(`${num1} equal ${num2}`);
console.log(short);

let numSwitch = 6;
switch (numSwitch) {
  case 1:
    console.log("one");
    break;
  case 2:
    console.log("two");
    break;
  case 3:
    console.log("three");
    break;
  case 4:
    console.log("four");
    break;
  case 5:
    console.log("five");
    break;
  default:
    console.log("number is greater than 5 and smaller than 1");
    break;
}

function divideNumbers(n1 = 20, n2 = 10) {
  // because the default value is undefined so change the default value
  return `divide ${n1} / ${n2} = ${n1 / n2}`;
}
/*arrow function
const divideNumbers=(n1=20,n2=10) => {
    return `divide ${n1} / ${n2} = ${n1/n2}`;
}
*/
console.log(divideNumbers(43, 13));

//constructor function
/*function Person(nameF,nameL,myId,date) { // should start capital char 
    this.nameF=nameF;
    this.nameL=nameL;
    this.myId=myId;
    this.date=new Date(date);
    // this.region=()=>{
        // return ("we are muslims");
    // }
    this.getFullName=()=>{
        return (`${this.nameF} ${this.nameL}`);
    }
}
Person.prototype.region=()=>{
    return ("we are muslims");
}*/
class Person {
  constructor(nameF, nameL, myId, date) {
    this.nameF = nameF;
    this.nameL = nameL;
    this.myId = myId;
    this.date = new Date(date);
  }
  region() {
    return "we are muslims";
  }
  getFullName() {
    return `${this.nameF} ${this.nameL}`;
  }
}

// instantiate object
const personOne = new Person("mohammed", "hamdy", 0, "0/0/0");
const personTwo = new Person("mahmoud", "hamdy", 0, "0/0/0");

console.log(personOne);
console.log(personTwo.nameF, personTwo.nameL);
console.log(personOne.getFullName());
console.log(personOne.region());
console.log(typeof Person);
console.log(typeof personOne);
