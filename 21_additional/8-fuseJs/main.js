// const products = [
//   { name: "iPhone 15" },
//   { name: "Samsung Galaxy" },
//   { name: "Huawei Nova" },
//   { name: "Xiaomi Redmi" },
//   { name: "Google Pixel" }
// ];

// const options = {
//   keys: ["name"],
//   threshold: 0.3
// };

// const fuse = new Fuse(products, options);

// const searchInput = document.getElementById("search");
// const resultsList = document.getElementById("results");

// searchInput.addEventListener("input", () => {
//   const query = searchInput.value;
//   const results = fuse.search(query);

//   resultsList.innerHTML = "";
//   results.forEach(result => {
//     const li = document.createElement("li");
//     li.textContent = result.item.name;
//     resultsList.appendChild(li);
//   });
// });
const searchInput = document.getElementById("search");
const resultsList = document.getElementById("results");
let users = [];
let fuse;

fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => response.json())
  .then((data) => {
    users = data;

    // إعداد Fuse.js
    const options = {
      keys: ["name", "email", "username"],
      threshold: 0.3,
      includeScore: true,
    };
    fuse = new Fuse(users, options);

    // عرض كل المستخدمين في الأول
    showResults(users);
  });

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim();

  if (query === "") {
    showResults(users);
    return;
  }

  const results = fuse.search(query).map((res) => res.item);
  showResults(results);
});

function showResults(data) {
  resultsList.innerHTML = "";
  data.forEach((user) => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${user.name}</strong> (${user.email})`;
    resultsList.appendChild(li);
  });
}
