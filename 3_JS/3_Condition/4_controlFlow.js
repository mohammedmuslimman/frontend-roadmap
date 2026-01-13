let age = 20;
let gender = "male";
if (age >= 18) {
  if (gender == "male") {
    console.log("You Can Sign Up");
  }
} else {
  console.log("you must be least 18 to sign up");
}

if (age >= 18 && gender == "male") {
  console.log("You can sign up");
} else {
  console.log("you must be least 18 to sign up");
}

let day = 5,
  dayName;

if (day == 1) {
  dayName = "fri";
} else if (day == 2) {
  dayName = "sat";
} else if (day == 3) {
  dayName = "sun";
} else if (day == 4) {
  dayName = "mon";
} else if (day == 5) {
  dayName = "tue";
} else if (day == 6) {
  dayName = "wed";
} else if (day == 7) {
  dayName = "thr";
}
console.log(`the dayName of ${day} is ${dayName}`);

let Day = 5;
Day == 1
  ? (dayName = "fri")
  : Day == 2
  ? (dayName = "sat")
  : Day == 3
  ? (dayName = "sun")
  : Day == 4
  ? (dayName = "mon")
  : Day == 5
  ? (dayName = "tue")
  : Day == 6
  ? (dayName = "wed")
  : Day == 7
  ? (dayName = "thr")
  : "your input is wrong";
console.log(`the dayName of ${Day} is ${dayName}`);

let days = 5;
switch (days) {
  case 0:
  case 1:
    dayName = "fri";
    break;
  case 2:
    dayName = "sat";
    break;
  case 3:
    dayName = "sun";
    break;
  case 4:
    dayName = "mon";
    break;
  case 5:
    dayName = "tue";
    break;
  case 6:
    dayName = "wed";
    break;
  case 7:
    dayName = "thr";
    break;
  default:
    console.log("your input is wrong");
}
console.log(`the dayName of ${days} is ${dayName}`);

let counter = 0;
while (counter < 10) {
  console.log(counter);
  counter++;
}

console.log("---------------------------------------");
for (let a = 0; a < 10; a++) {
  console.log(a);
}
console.log("---------------------------------------");
let b = 0;
for (;;) {
  if (b >= 10) {
    break;
  }
  console.log(b);
  b++;
}

console.log("---------------------------------------");
label: for (let i = 0; i <= 5; i++) {
  for (let j = 0; j <= 5; j++) {
    if (i + j == 5) {
      break;
    }
    console.log(i, j);
  }
}
console.log("---------------------------------------");
label: for (let I = 0; I <= 5; I++) {
  for (let J = 0; J <= 5; J++) {
    if (I + J == 5) {
      break label;
    }
    console.log(I, J);
  }
}

console.log("---------------------------------------");
const board = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let s = "";
for (let m = 0, n = 1; m < board.length; m++, n++) {
  s += board[m] + "-";
  if (n % 3 == 0) {
    console.log(s);
    s = "";
  }
}
