const hour = document.querySelector(".hour");
const minute = document.querySelector(".minute");
const second = document.querySelector(".second");

function clock() {
  const date = new Date();

  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();

  const hoursArrow = (hours / 12) * 360;
  const minutesArrow = (minutes / 60) * 360;
  const secondsArrow = (seconds / 60) * 360;

  hour.style.transform = `rotate(${hoursArrow}deg)`;
  minute.style.transform = `rotate(${minutesArrow}deg)`;
  second.style.transform = `rotate(${secondsArrow}deg)`;
}

setInterval(clock, 1000);
