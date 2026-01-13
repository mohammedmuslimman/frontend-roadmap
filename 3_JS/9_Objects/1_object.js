let person = {
  firstName: "mohammed",
  lastName: "Hamdy",
};

console.log(person.firstName); //dot notation
console.log(person["lastName"]); //array like notation

person.lastName = "";
console.log(person);

person.thirdName = "";
console.log(person);
delete person.thirdName;
console.log(person);

console.log("thirdName" in person);
console.log("firstName" in person);
