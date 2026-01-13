let num = 0;

const value = document.querySelector(".value");
const buttons = document.querySelectorAll(".btn");
const h1 = document.querySelector("h1");

buttons.forEach((button) => {
  button.addEventListener("click", (e) => {
    const classes = e.currentTarget.classList;

    if (classes.contains("inc")) {
      num++;
    } else if (classes.contains("dec")) {
      num--;
    } else {
      num = 0;
    }

    value.textContent = num;

    if (num > 0) {
      value.style.color = "#fa5252";
      h1.style.color = "#fa5252";
    } else if (num < 0) {
      value.style.color = "#fa525270";
      h1.style.color = "#fa525270";
    } else {
      value.style.color = "#fa5252b1";
      h1.style.color = "#fa5252b1";
    }
  });
});
