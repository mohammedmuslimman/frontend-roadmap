console.log(document); // html file
console.log("____________________________________");
console.log(document.documentElement); // html element
console.log("____________________________________");
console.log(document.head);
console.log("____________________________________");
console.log(document.body);
console.log("____________________________________");
console.log(document.childNodes); //
console.log("____________________________________");
console.log(document.children); // elements
console.log("____________________________________");
console.log(document.forms);
console.log("____________________________________");
console.log(document.links);
console.log("____________________________________");
console.log(document.images);
console.log("____________________________________");
console.log(document.styleSheets);
console.log("____________________________________");
console.log(document.scripts);
console.log("____________________________________");
console.log(document.activeElement); // default is body
console.log("____________________________________");
console.log(document.querySelector("#h1"));
console.log("____________________________________");
console.log(document.body.id); // id value for the element
console.log("____________________________________");
console.log(document.body.className); // class value for the element
console.log("____________________________________");
console.log(document.body.style); // to change the style of the element
console.log("____________________________________");
console.log(document.body.innerHTML);
console.log("____________________________________");
console.log(document.body.textContent);
console.log("____________________________________");
console.log(document.body.attributes);
console.log("____________________________________");
console.log(document.documentElement.parentNode);
console.log("____________________________________");
console.log(document.documentElement.firstChild);
console.log("____________________________________");
console.log(document.documentElement.lastChild);
console.log("____________________________________");
console.log(document.documentElement.previousSibling);
console.log("____________________________________");
console.log(document.documentElement.nextSibling);
console.log("____________________________________");
const quote = document.createElement("q");
quote.textContent = "run if you not eat to not eaten";
document.body.appendChild(quote);

const image = document.querySelector("img");
document.body.removeChild(image);

const quotation = document.createElement("q");
quotation.textContent =
  "Run, and if you don't run to eat, run so you won't be eaten. ";
document.body.replaceChild(quotation, quote);

const div = document.querySelector("div");
document.body.insertBefore(quotation, div);
console.log("____________________________________");
div.classList.add("divClass"); // إضافة فئة
div.classList.remove("divClass"); // إزالة فئة
document.body.classList.toggle("class"); // تبديل الفئة (إضافتها إذا لم تكن موجودة، وإزالتها إذا كانت موجودة)

console.log(document.body.hasAttribute("class"));
console.log(div.hasAttribute("class"));

console.log("____________________________________");
const button = document.querySelector("button");

function alertMessage() {
  alert("button clicked");
}
button.addEventListener("click", alertMessage);
// button.removeEventListener("click", alertMessage);

/* 


click	يُطلق عند النقر على العنصر.
dblclick	يُطلق عند النقر المزدوج على العنصر.
mouseover	يُطلق عند تمرير الماوس فوق العنصر.
mouseout	يُطلق عند مغادرة الماوس للعنصر.
mousedown	يُطلق عند الضغط على زر الفأرة فوق العنصر.
mouseup	يُطلق عند الإفراج عن زر الفأرة فوق العنصر.


input	يُطلق عند تغيير قيمة عنصر الإدخال.
change	يُطلق عند تغيير قيمة عنصر الإدخال وفقدانه للتركيز.
focus	يُطلق عند تركيز العنصر (عند النقر عليه أو الانتقال إليه).
blur	يُطلق عند فقدان التركيز من العنصر.

resize	يُطلق عند تغيير حجم نافذة المتصفح.
scroll	يُطلق عند تمرير الصفحة.
error	يُطلق عند حدوث خطأ في تحميل مورد (مثل صورة أو نص).


*/
console.log("____________________________________");

div.setAttribute("id", "container");
console.log(div.hasAttribute("id"));
console.log(div.getAttribute("id"));

console.log("____________________________________");
