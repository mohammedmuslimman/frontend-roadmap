const cars = ["BMW", "Volvo", "Saab", "Ford", "Fiat", "Audi"];

for (let i = 0; i < cars.length; i++) {
  console.log(cars[i]);
}

for (let i in cars) {
  console.log(i);
}

for (let i of cars) {
  console.log(i);
}

for (let i = 0, len = cars.length, text = ""; i < len; i++) {
  text += cars[i] + "-";
  console.log(text);
}

for (let i = 0, len = cars.length, text = ""; i < len; ) {
  text += cars[i] + "-";
  console.log(text);
  i++;
}

let i = 0;
let len = cars.length;
let text = "";
for (; i < len; i++) {
  text += cars[i] + "-";
  console.log(text);
}
i = 0;
text = "";
do {
  text += cars[i] + "-";
  console.log(text);
  i++;
} while (cars[i]);

for (let i = 0; i <= 10; i++) {
  if (i == 7) {
    break;
  }
  console.log(i);
}
for (let i = 0; i <= 10; i++) {
  if (i == 7) {
    continue;
  }
  console.log(i);
}
