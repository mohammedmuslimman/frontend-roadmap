// classList.toggle() method allows you to add or remove a class

const container = document.querySelector(".container");
const search = document.querySelector(".search-img");

search.addEventListener("click", () => {
  container.classList.toggle("active");
  if (container.classList.contains("active")) {
    search.title = "press to search";
  } else {
    search.title = "press to close";
  }
});
