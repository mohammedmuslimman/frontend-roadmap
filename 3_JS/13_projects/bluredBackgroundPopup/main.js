const firstContainer = document.querySelector(".container");
const firstButton = document.querySelector(".btn");

const popupContainer = document.querySelector(".popup-container");
const icon = document.querySelector(".icon");

firstButton.addEventListener("click", () => {
  firstContainer.classList.add("active");
  popupContainer.classList.remove("active");
});

icon.addEventListener("click", () => {
  popupContainer.classList.add("active");
  firstContainer.classList.remove("active");
});
