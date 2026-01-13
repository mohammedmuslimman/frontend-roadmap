import Fuse from "fuse.js";

const names = ["Mohammed", "Ahmed", "Mona"];
const fuse = new Fuse(names);
const result = fuse.search("mohamed");
console.log(result);

const users = [
  { name: "Mohammed", city: "Zagazig" },
  { name: "Ahmed", city: "Cairo" },
  { name: "Mona", city: "Alexandria" },
];

const options = {
  keys: ["name", "city"],
  threshold: 0.3, // كل ما الرقم أقل → دقة أعلى
  includeScore: true, // يعرض نسبة التطابق
  ignoreLocation: true, // يتجاهل مكان الكلمة
};

const fuse2 = new Fuse(users, options);

const result2 = fuse2.search("za");
console.log(result2);
