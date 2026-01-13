// It is best used for simple conditional logic.
// Complex, nested ternary operators can make the code harder to understand.
let age = 18;
let canVote = age >= 18 ? "Yes, you can vote." : "No, you cannot vote.";
console.log(canVote); // Output: Yes, you can vote.
//------------------------------------------------------------------------------------------------
function getStatus(score) {
  return score >= 60 ? "Passed" : "Failed";
}
console.log(getStatus(75)); // Output: Passed
console.log(getStatus(50)); // Output: Failed
//------------------------------------------------------------------------------------------------
let score = 85;
let grade = score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : "D";
console.log(grade); // Output: B
//------------------------------------------------------------------------------------------------
function showMessage(message) {
  console.log(message);
}
let isLoggedIn = true;
isLoggedIn ? showMessage("Welcome back!") : showMessage("Please log in."); // Output: Welcome back!
//-------------------------------------------------------------------------------------------------
let age1 = 20;
let access = age1 >= 18 && age1 <= 65 ? "Access granted" : "Access denied";
console.log(access); // Output: Access granted
