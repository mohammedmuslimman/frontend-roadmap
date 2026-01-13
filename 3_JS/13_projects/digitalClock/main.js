setInterval(() => {
  // get time indicator elements
  let hours = document.getElementById("hours");
  let minutes = document.getElementById("minutes");
  let secondes = document.getElementById("seconds");
  let am_pm = document.getElementById("am-pm");

  // digits time indicator
  let H = document.getElementById("h");
  let M = document.getElementById("m");
  let S = document.getElementById("s");

  // dot time indicator
  let dotH = document.querySelector(".h_dot");
  let dotM = document.querySelector(".m_dot");
  let dotS = document.querySelector(".s_dot");

  // get current time
  let h = new Date().getHours();
  let m = new Date().getMinutes();
  let s = new Date().getSeconds();
  let ap = h >= 12 ? "PM" : "AM";

  // convert to 12 hour format
  if (h > 12) {
    h = h - 12;
  }

  // add 0 before single digit
  h = h < 10 ? "0" + h : h;
  m = m < 10 ? "0" + m : m;
  s = s < 10 ? "0" + s : s;

  // set time and label
  hours.innerHTML = h + " Hours";
  minutes.innerHTML = m + " Minutes";
  secondes.innerHTML = s + " Seconds";
  am_pm.innerHTML = ap;

  // set time circular indicator
  H.style.strokeDashoffset = 440 - (440 * h) / 12;
  M.style.strokeDashoffset = 440 - (440 * m) / 60;
  S.style.strokeDashoffset = 440 - (440 * s) / 60;

  // set dot time position indicator
  dotH.style.transform = `rotate(${h * 30}deg)`;
  dotM.style.transform = `rotate(${m * 6}deg)`;
  dotS.style.transform = `rotate(${s * 6}deg)`;
}, 1000);
