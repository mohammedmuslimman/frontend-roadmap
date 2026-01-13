let age = 21;

if (age < 21) {
  console.log("smaller");
} else if (age > 21) {
  console.log("bigger");
} else {
  console.log("this is my age");
}
//----------------------------------------------------------------
switch (age) {
  case 21:
    console.log("this is my age");
    break;
  case 22:
    console.log("bigger");
    break;
  case 19:
    console.log("smaller");
    break;
  default:
    console.log("this is not my age");
}
//----------------------------------------------------------------
let hour = 7;

if (hour >= 6 && hour < 12) {
  console.log("good morning");
} else if (hour >= 12 && hour < 18) {
  console.log("good afternoon");
} else {
  console.log("good evening");
}
