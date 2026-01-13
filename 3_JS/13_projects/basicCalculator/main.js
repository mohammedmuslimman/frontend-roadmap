const button = document.querySelectorAll("button");
const result = document.getElementById("result");

button.forEach((element) => {
  element.addEventListener("click", () => {
    const buttonContent = element.textContent;

    if (buttonContent === "C") {
      clearResult();
    } else if (buttonContent === "=") {
      calculateResult();
    } else {
      displayResult(buttonContent);
    }
  });
});

function displayResult(buttonContent) {
  result.value += buttonContent;
}

function calculateResult() {
  result.value = eval(result.value);
}

function clearResult() {
  result.value = "";
}
