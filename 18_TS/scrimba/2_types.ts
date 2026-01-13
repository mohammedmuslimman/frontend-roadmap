const myName: string = "mohammed";
const myAge: number = 21;
const male: boolean | string = true; // "yes"

type Address = {
  street: string;
  city: string;
  country: string;
};

type Person1 = {
  name: string;
  age: number;
  isStudent: boolean;
  address: Address;
};
type Person2 = Partial<Person1>; // that mean name?:string , age?:number , isStudent?:boolean ,  address?:Address . ? that mean Optional features(may exist or notExist).
type Person = Person1 | Person2;

let person1: Person1 = {
  name: "mahmoud",
  age: 10,
  isStudent: false,
  address: {
    street: "123",
    city: "AnyTown",
    country: "EG",
  },
};
let person2: Person2 = {
  name: "mohammed",
  age: 21,
  isStudent: true,
};

let people: Person[] = [person1, person2];
