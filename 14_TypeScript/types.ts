let myName: string = "mohammed";
let myAge: number = 21;
let isActive: boolean = false;

let numbers: number[] = [1, 2, 3, 4];
let names: string[] = ["mohammed", "hamdy"];

let person: { myName: string; myAge: number } = {
  myName: "mohammed",
  myAge: 25,
};

function greet(yourName: string): void {
  console.log(`peace upon you ${yourName}`);
}

greet(myName);

const variable: any = "default variable";

// التعدادات (Enums): لتحديد مجموعة من القيم الثابتة.

enum Color {
  Red = "#ff0000",
  Green = "#00ff00",
  Blue = "#0000ff",
}

let changeColor: Color = Color.Red;
console.log(changeColor);

// الواجهات (Interfaces): لتعريف هيكل الكائنات.

interface Person {
  otherName: string;
  otherAge: number;
  welcome(funcName: string): string;
}

let myObj: Person = {
  otherName: "mohammed",
  otherAge: 25,
  welcome(funcName) {
    return `Peace be upon you ${funcName}, welcome to our website!`;
  },
};

let tuple: [string, number, boolean] = ["mohammed", 21, true];

let id: string | number = 123;
