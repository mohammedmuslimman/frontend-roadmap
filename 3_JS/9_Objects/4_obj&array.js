// Objects are collections of key-value pairs and are used to store related data and methods.
// Arrays are ordered lists of values, and they are useful for storing lists or collections of data.
// Properties in JavaScript are key-value pairs associated with objects
// Methods are functions associated with objects
// this: keyword is used inside methods to refer to the object the method belongs to

const person = {
  name: "Mohammed",
  age: 20,
};
// Add a new property
person.profession = "Developer";
// Modify an existing property
person.age = 21;
// Delete a property
delete person.profession;
console.log(person); // Output: { name: 'Mohammed', age: 21 }

const person1 = new Object();
person1.name = "ahmed";
person1.age = 21;
person1.profession = "developer";
console.log(person1["name"]); // Output: ahmed

function personFunction(name, age) {
  this.name = name;
  this.age = age;
}

const person2 = new personFunction("mohammed", 21);
console.log(person2.name); // Output: mohammed

const num = [1, 2, 3, 4, 5];
console.log(num[0]); // Output: 1

const fruits = new Array("Apple", "Banana");
console.log(fruits[1]); // Output: Banana

const numbers = [10, 20, 30];
// Add elements
numbers.push(40); // Add to the end
numbers.unshift(5); // Add to the beginning
// Modify an element
numbers[1] = 15; // Change the second element (index 1)
// Remove elements
numbers.pop(); // Remove from the end
numbers.shift(); // Remove from the beginning
console.log(numbers); // Output: [15, 20, 30]

const animals = ["Dog", "Cat", "Elephant"];
// Add elements using push
animals.push("Horse");
console.log(animals); // Output: ['Dog', 'Cat', 'Elephant', 'Horse']

// Remove the last element using pop
animals.pop();
console.log(animals); // Output: ['Dog', 'Cat', 'Elephant']

// Add elements using splice (at index 1, delete 0 elements, and add 'Tiger')
animals.splice(1, 0, "Tiger");
console.log(animals); // Output: ['Dog', 'Tiger', 'Cat', 'Elephant']

// Slice the array (new array from index 1 to 3)
const newAnimals = animals.slice(1, 3);
console.log(newAnimals); // Output: ['Tiger', 'Cat']

const users = [
  { name: "mohammed", age: 20 },
  { name: "ahmed", age: 0 },
  { name: "ali", age: 0 },
];
console.log(users[1].name); // Output: ahmed

const student = {
  name: "mohammed",
  grades: [85, 90, 92],
};
console.log(student.grades[1]); // Output: 90

const car = {
  brand: "Toyota", // brand is a property with the value 'Toyota'
  model: "Corolla",
  year: 2020,
};
console.log(car.brand); // Accessing a property (Output: Toyota)
console.log(car["year"]); // Accessing a property using bracket notation (Output: 2020)

const person4 = {
  firstName: "Mohammed",
  lastName: "Hamdy",
  age: 21,
  fullName: function () {
    return this.firstName + " " + this.lastName; // this refers to the current object
  },
};
console.log(person4.fullName()); // Output: Mohammed Hamdy Accessing a method
console.log(Object.keys(person4)); // Output: ['firstName', 'lastName', 'age']
console.log(Object.values(person4)); // Output: ['Mohammed', 'Hamdy', 21]
console.log(Object.entries(person4)); // Output: [['firstName', 'Mohammed'], ['lastName', 'Hamdy'], ['age', 21]]
console.log(typeof Object.entries(person4)); // Output: 'object' type of array is object

const fruits1 = ["Apple", "Banana"];
console.log(fruits1.length); // Output: 2 property

const numbers2 = [1, 2, 3, 4, 5];
// push() - Add an element to the end
numbers2.push(6); // built-in method
console.log(numbers2); // Output: [1, 2, 3, 4, 5, 6]
// pop() - Remove the last element
numbers2.pop(); // built-in method
console.log(numbers2); // Output: [1, 2, 3, 4, 5]
// shift() - Remove the first element
numbers2.shift(); // built-in method
console.log(numbers2); // Output: [2, 3, 4, 5]
// unshift() - Add an element to the beginning
numbers2.unshift(1); // built-in method
console.log(numbers2); // Output: [1, 2, 3, 4, 5]

const rectangle = {
  width: 10,
  height: 5,
  area: function () {
    return this.width * this.height;
  },
};
console.log(rectangle.area()); // Output: 50 custom method

const numbers3 = [1, 2, 3];
const [first, , third = 4] = numbers3; 
console.log(first); // Output: 1
// console.log(second);// Output: ReferenceError: second is not defined
console.log(third); // Output: 3

const person5 = { name: "Mohammed", age: 21 };
const { name, age: myAge } = person5;
console.log(name); // Output: 'Mohammed'
console.log(myAge); // Output: 21
// console.log(myName); // Output: ReferenceError: myName is not defined

const place = {
  address: {
    city: "???",
    country: "Egypt",
  },
};

const {
  address: { city, country },
} = place;
console.log(city); // Output: '???'
console.log(country); // Output: 'Egypt'
