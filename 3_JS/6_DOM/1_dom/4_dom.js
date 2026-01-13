// Dom: Document Object Model    used to manipulate content and style structure it's unique/useful tool of js

// document is the root of DOM tree his child is <html>

// attributes is child of his parent and content is child of his parent

/* getElementById() */
const heading= document.getElementById('heading');
//----------------------------------------------------------------
/* getElementByClassName() */
const listItem= document.getElementsByClassName('list-items');
//----------------------------------------------------------------
/* getElementByTagName() */
const listItem_2= document.getElementsByTagName('li');
//----------------------------------------------------------------
/* querySelectorAll() */
const selectorAll= document.querySelectorAll('.list-items');
//----------------------------------------------------------------
/* querySelector() */
const selector= document.querySelector('div');

const selector1= document.querySelector('.list-items');

const selector2= document.querySelector('#list-items');
//----------------------------------------------------------------
/* * */
const ul= document.querySelector('ul');
console.log(ul.innerHTML);
console.log(ul.innerText);
console.log(ul.textContent);
//----------------------------------------------------------------
// create element 
const li= document.createElement('li');
// adding element
ul.append(li);
// modify content
li.innerText='calisthenics';
// modify attribute
li.setAttribute('class','list-item');
// remove attribute
li.removeAttribute('class');
console.log(li.getAttribute('class'));
li.classList.add('list-items');
console.log(li.classList.contains('list-items'));
li.classList.remove('list-items');
console.log(li.classList.contains('list-items'));
// remove element
li.remove();



/* parent node traversal */
let ul_2= document.querySelector('ul');
console.log(ul_2.parentElement.parentElement.parentElement.parentElement);
console.log(ul_2.parentNode.parentNode.parentNode.parentNode);

const html= document.documentElement;
console.log(html.parentElement);
console.log(html.parentNode);
console.log(html);



/* child node traversal */
let ul_3= document.querySelector('ul');
console.log(ul_3.childNodes);
console.log(ul_3.firstChild);
console.log(ul_3.lastChild);

console.log(ul_3.children);
console.log(ul_3.firstElementChild);
console.log(ul_3.lastElementChild);


/* siblings node traversal*/
let ul_4= document.querySelector('ul');
console.log(ul_4.nextSibling);
console.log(ul_4.previousSibling);
console.log(ul_4.nextElementSibling);
console.log(ul_4.previousElementSibling);


