const regex = /\d+/;
const text = "My ID is 12345";
console.log(regex.test(text)); // true
console.log(regex.exec(text)); //[ '12345', index: 9, input: 'My ID is 12345', groups: undefined ]

const regex2 = /\d+/g;
const text2 = "Order 5678 and 1234";
const result = text2.match(regex2);
console.log(result); // ["5678", "1234"]

const regex3 = /dog|cat/gi;
const text3 = "I love my dog and my cat.";
const replaced = text3.replace(regex3, "pet");
console.log(replaced); // "I love my pet and my pet."

const myRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
const myGmail = "mohammedmuslimman@gmail.com";
console.log(myRegex.test(myGmail));
