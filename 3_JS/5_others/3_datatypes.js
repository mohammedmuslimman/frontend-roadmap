let age = 25; // Integer
console.log(age); // Use the 'age' variable
let price = 19.99; // Floating-point number
console.log(price);
//----------------------------------------------------------------
let myName = "mohammed";// Double quotes
console.log(myName); 
let greeting = 'Hello, World!'; // Single quotes
console.log(greeting);
//----------------------------------------------------------------
let isLoggedIn = true;
console.log(isLoggedIn);
let isAvailable = false;
console.log(isAvailable);
//----------------------------------------------------------------
let x; // x is undefined
console.log(x); // Output: undefined
//----------------------------------------------------------------
let user = null;
console.log(user); // Output: null
//----------------------------------------------------------------
let symbol1 = Symbol();
let symbol2 = Symbol("description");
console.log(symbol1 === symbol2); // Output: false (each symbol is unique)
//----------------------------------------------------------------
let bigNumber = 123456789012345678901234567890n;
console.log(bigNumber);
let anotherBig = BigInt(12345678901234567890n);
console.log(anotherBig);
//----------------------------------------------------------------
let person = {
  name: "mohammed",
  age: 21,
  greet: function () {
    console.log("Peace be upon you. !");
  },
};
person.greet(); // Output: Peace be upon you. !
//----------------------------------------------------------------
let fruits = ["apple", "banana", "orange"];
let mixed = [1, "Peace be upon you. ", true];
console.log(mixed);
console.log(fruits[0]); // Output: apple
//----------------------------------------------------------------
function add(a, b) {
  return a + b;
}
console.log(add(5, 3)); // Output: 8
//----------------------------------------------------------------
let today = new Date();
console.log(today); // Output: Current date and time
//----------------------------------------------------------------
let regex = /peace/i; // Case-insensitive search for 'peace'
console.log(regex.test("Peace be upon you. ")); // Output: true
//----------------------------------------------------------------
let map = new Map();
map.set("name", "Mohammed");
map.set(1, "one");
console.log(map.get("name")); // Output: Mohammed
//----------------------------------------------------------------
let set = new Set([1, 2, 2, 3, 4]);
console.log(set); // Output: Set { 1, 2, 3, 4 }
//----------------------------------------------------------------
console.log(typeof 25); // "number"
console.log(typeof "Peace be upon you. "); // "string"
console.log(typeof true); // "boolean"
console.log(typeof {}); // "object"
console.log(typeof []); // "object" (Arrays are considered objects)
console.log(typeof null); // "object" (this is a quirk in JavaScript)
console.log(typeof undefined); // "undefined"

// Number	    Integers and floating-point numbers	                42, 3.14
// String	    Sequence of characters	                            'Hello', "World"
// Boolean	    Logical true or false	                            true, false
// Undefined	Variable declared but not assigned a value	        undefined
// Null	        Represents no value	                                null
// Symbol	    Unique identifier	                                Symbol('desc')
// BigInt	    Large integers	                                    12345678901234567890n
// Object	    Key-value pairs	                                    { name: 'John', age: 30 }
// Array	    Ordered collection of values	                    [1, 2, 3], ['a', 'b', 'c']
// Function	    Block of code that performs a task	                function greet() {}
// Date	        Represents a date and time	                        new Date()
// RegExp	    Regular expressions for pattern matching	        /\w+/
// Map	        Collection of key-value pairs with unique keys	    new Map()
// Set	        Collection of unique values	                        new Set([1, 2, 3])
