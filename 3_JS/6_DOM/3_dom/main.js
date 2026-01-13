// createElement("tag"): Creates a new element.
// appendChild(newElement): Adds a new element as the last child.
// parentNode.insertBefore(newElement, referenceElement): Inserts a new element before a reference element.
// parentNode.removeChild(element): Removes a child element.
// parentNode.replaceChild(newElement, oldElement): Replaces an element with another.
// remove(): Removes the selected element.
// setAttribute(attribute, value): Adds or modifies an attribute.
// removeAttribute(attribute): Removes an attribute.
// click: When an element is clicked.
// mouseover: When the mouse hovers over an element.
// keydown: When a key is pressed.
// submit: When a form is submitted.
// change: When an input field’s value changes.
// input: When the user types into a text input.
// addEventListener(event, function): Attaches an event listener.
// removeEventListener(event, function): Removes an event listener.

// Select an element with class 'myClass'
const h1 = document.querySelector(".myClass");

// Select an element with id 'myId'
// const ele = document.querySelector('#myId');
const h2 = document.getElementById("myId");

// Select the first <p> element
const paragraph = document.querySelector("p");

console.log(h1);
console.log(h2);
console.log(paragraph);

const newParagraph = document.createElement("p"); // Create  paragraph element
newParagraph.innerText = "This is a new paragraph!"; // Set the content

const divContainer = document.getElementById("container");

divContainer.appendChild(newParagraph); // Add it to the end of a specific container (e.g., <div id="container">)

const newHeading = document.createElement("h2");
newHeading.innerText = " This is  a new  heading";

divContainer.parentNode.insertBefore(newHeading, divContainer);

paragraph.remove();

divContainer.innerHTML += `<strong> new HTML content </strong>`;

// Add a class
// element.setAttribute('class', 'newClass');

// Change an attribute
// element.setAttribute('src', 'newImage.png');

// Remove an attribute
// element.removeAttribute('class');

// element.style.color = "blue";  // Change text color to blue
// element.style.fontSize = "20px";  // Change font size to 20px
// element.style.display = "none";  // Hide the element

const newElement2 = document.createElement("h2");
newElement2.innerText = "heading Two";

h2.parentNode.replaceChild(newElement2, h2);

const button = document.getElementById("button");
button.addEventListener("click", () => {
  alert("Peace be upon you.");
});

button.addEventListener("mouseover", () => {
  button.style.backgroundColor = "lightblue";
});
button.addEventListener("mouseout", () => {
  button.style.backgroundColor = "transparent";
});

function styleButton() {
  button.style.backgroundColor = "#343400";
}

button.addEventListener("click", styleButton);
// button.removeEventListener("click",styleButton); // to remove event

button.addEventListener("click", function (event) {
  console.log(event.target); // The element that was clicked
  console.log(event.target.tagName);
  console.log(event.target.innerText);
  console.log(event.type); // The type of event ('click')
  console.log(event.clientX, event.clientY); // Mouse coordinates
});

const form = document.getElementById("form");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  alert("how are you");
});
