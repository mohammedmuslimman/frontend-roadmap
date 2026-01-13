const button = document.getElementById("button");
const birthDay = document.getElementById("birthday");
const result = document.getElementById("result");

const currentYear = new Date().getFullYear();
const currentMonth = new Date().getMonth();
const currentDay = new Date().getDate();

button.addEventListener("click", () => {
  const birthYear = new Date(birthDay.value).getFullYear();
  const birthMonth = new Date(birthDay.value).getMonth();
  const birthDays = new Date(birthDay.value).getDate();
  result.innerHTML = `Your Age is <span> ${
    currentYear - birthYear
  }</span>  years  / <span>${
    -1 * (birthMonth - currentMonth)
  }</span> months / <span>${-1 * (birthDays - currentDay)}</span> days`;
});
