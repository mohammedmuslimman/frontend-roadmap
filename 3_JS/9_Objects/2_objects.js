let person = {
  firstName: "mohammed",
  age: 20,
  g: function () {
    console.log("Peace be upon you. ");
  },
  r() {
    console.log("Peace be upon you. ");
  },
  both() {
    console.log(`my Name is ${this.firstName} and my Age is ${this.age}`);
  },
};
person.greet = () => {
  console.log("Peace be upon you. ");
};
person.greet();
console.log("Peace be upon you", person.firstName);

function welcome() {
  console.log("welcome");
}
person.Welcome = welcome;
person.Welcome();
person.both();

function show() {
  console.log(this === undefined);
  function display() {
    console.log(this === undefined);
  }
  display();
}

show();
delete person.age;
console.log(person.hasOwnProperty("age"));
console.log(Object.values(person));
console.log(Object.entries(person));

let human = {
  gender: undefined,
  tall: "?",
};
// let gender=human.gender;
// let tall=human.tall;
// console.log(gender,tall);

// let {gender,tall}=human;
// console.log(gender,tall);

// let {gender:G,tall:T}=human
// console.log(G,T);

let { gender: G = "Male", tall: T } = human;
console.log(G, T);


