let age = 18;

if (age >= 18) {
  console.log("You are eligible to vote.");
} else {
  console.log("You are not eligible to vote.");
}
// Output: "You are eligible to vote."
//----------------------------------------------------------------
let isLoggedIn = true;

if (isLoggedIn) {
  console.log("Welcome back!");
}
// Output: "Welcome back!"
//-----------------------------------------------------------------
let score = 75;

if (score >= 90) {
  console.log("You got an A.");
} else if (score >= 80) {
  console.log("You got a B.");
} else if (score >= 70) {
  console.log("You got a C.");
} else {
  console.log("You need to improve.");
}
// Output: "You got a C."
//----------------------------------------------------------------
let num = 10;

if (num > 0) {
  console.log("The number is positive.");

  if (num % 2 === 0) {
    console.log("The number is even.");
  } else {
    console.log("The number is odd.");
  }
} else {
  console.log("The number is not positive.");
}
// Output:
// "The number is positive."
// "The number is even."
//----------------------------------------------------------------
let age1 = 25;

if (age1 >= 18 && age1 <= 65) {
  console.log("You are of working age.");
} else {
  console.log("You are not of working age.");
}
// Output: "You are of working age."
//----------------------------------------------------------------
let age2 = 20;
let canVote = age2 >= 18 ? "can vote." : "can't vote.";
console.log(canVote);
// Output: "You can vote."
//----------------------------------------------------------------
let value = 42;

if (typeof value === "string") {
  console.log("Value is a string.");
} else if (typeof value === "number") {
  console.log("Value is a number.");
} else {
  console.log("Value is of an unknown type.");
}
// Output: "Value is a number."
//----------------------------------------------------------------
// Use switch: When you have many specific values to compare against
let day = 3;

switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  case 4:
    console.log("Thursday");
    break;
  default:
    console.log("Unknown day");
}
// Output: "Wednesday"
//----------------------------------------------------------------
let fruit = "orange";

switch (fruit) {
  case "apple":
    console.log("You picked an apple.");
    break;
  case "banana":
    console.log("You picked a banana.");
    break;
  default:
    console.log("Unknown fruit.");
}
// Output: "Unknown fruit."
//----------------------------------------------------------------
let grade = "B";

switch (grade) {
  case "A":
    console.log("Excellent");
  case "B":
    console.log("Good");
  case "C":
    console.log("Average");
    break;
  default:
    console.log("Not Graded");
}
// Output: 
// "Good"
// "Average"
//----------------------------------------------------------------
let color = "blue";

switch (color) {
  case "red":
  case "blue":
  case "green":
    console.log("Primary color");
    break;
  case "yellow":
  case "purple":
    console.log("Secondary color");
    break;
  default:
    console.log("Unknown color");
}
// Output: "Primary color"
//----------------------------------------------------------------
let num1 = 5;

switch (true) {
  case num1 < 0:
    console.log("Negative number");
    break;
  case num1 === 0:
    console.log("Zero");
    break;
  case num1 > 0:
    console.log("Positive number");
    break;
  default:
    console.log("Unknown number");
}
// Output: "Positive number"
