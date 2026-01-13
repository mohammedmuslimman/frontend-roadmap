const container = document.querySelector(".container");

const careers = ["Muslim","YouTuber", "Frontend Developer", "Freelancer", "Instructor"];

let careerIndex = 0,
  textIndex = 0;

updateText();

function updateText() {
  textIndex++;
  container.innerHTML = `
    <h1>I am ${careers[careerIndex].slice(0, 1) === "I" ? "an" : "a"} ${careers[
    careerIndex
  ].slice(0, textIndex)}</h1>
    `;

  if (textIndex === careers[careerIndex].length) {
    careerIndex++;
    textIndex = 0;
  }
  if (careerIndex === careers.length) {
    careerIndex = 0;
  }
  setTimeout(updateText, 200);
}
