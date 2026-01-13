// object destructuring

const obj = {
  firstName: "mohammed",
  lastName: "hamdy",
  myAge: 21,
};

let { lastName, myAge = "20", firstName, gender = "male" } = obj;
console.log(firstName, lastName); //mohammed hamdy
console.log(myAge, gender); // 21 male

let { fName, lName, age } = obj;
console.log(fName, lName, age); //undefined undefined undefined

let { firstName: fName2, lastName: lName2, myAge: age2 } = obj;
console.log(fName2, lName2); //mohammed hamdy
console.log(age2); //21

const object = {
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
} = object;
console.log(address, name1, age1, country, city);
//----------------------------------------------------------------
// string destructuring

let myName = "mohammed hamdy";

let [one, two, three] = myName; //  []
console.log(one); // m
console.log(two); // o
console.log(three); // h

let { four, five, six } = myName; // {}
console.log(four, five, six); // undefined undefined undefined
//----------------------------------------------------------------
// array destructuring

let myNames = ["mohammed", "ahmed", "mostafa", "yaseen", "me"];

let [myName1, myName2, , ...myName3] = myNames; // []
console.log(myName1); // mohammed
console.log(myName2); // ahmed
console.log(myName3); // ["yaseen","me","]

let { myName11, myName22, myName33 } = myNames; // {}
console.log(myName11, myName22, myName33); // undefined undefined undefined

let { [0]: Name1, [1]: Name2, [2]: Name3 } = myNames;
console.log(Name1); // mohammed
console.log(Name2); // ahmed
console.log(Name3); // mostafa

let numbers = [1, 2, [3, 4], 5];

let [num1, num2, [num3, num4], num5] = numbers;
console.log(num1, num2, num3, num4, num5);
//----------------------------------------------------------------
// swapping by destructuring

let a = 10,
  b = 20;

[a, b] = [b, a];
console.log(a, b);


