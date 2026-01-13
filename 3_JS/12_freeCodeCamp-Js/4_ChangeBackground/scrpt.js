const colorsArr = [
  "#2C3E50",
  "#34495E",
  "#2C2C2C",
  "#616A6B",
  "#4A235A",
  "#2F4F4F",
  "#0E4B5A",
  "#36454F",
  "#2C3E50",
  "#800020",
  "#2C3655",
  "#344543",
  "#2C2567",
  "#616346",
  "#4A2aaa",
  "#2F4eee",
  "#0E443f",
  "#364334",
  "#2C3fad",
  "#800aef",
  "#348734",
  "#578453",
  "#43ff33",
  "#437877",
  "#475623",
  "#364fed",
  "#feeeed",
  "#477774",
  "#4555ff",
  "#fffee8",
  "#43ffb4",
  "#ffeedd",
  "#ccdddd",
  "#ddcdde",
  "#fefe44",
  "#ffee33",
  "#ffaadd",
  "#f33333",
  "#3333ff",
  "#3fffff",
];

function getRandomIndex() {
  return Math.floor(Math.random() * colorsArr.length);
}

const body = document.querySelector("body");
const bgHex = document.querySelector("#bg-hex");

function changeBackgroundColor() {
  const color = colorsArr[getRandomIndex()];
  body.style.backgroundColor = color;
  bgHex.textContent = color;
}

const button = document.querySelector("#btn");
button.addEventListener("click", changeBackgroundColor);
