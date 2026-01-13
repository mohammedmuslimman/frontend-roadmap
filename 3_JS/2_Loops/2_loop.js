/* For Loop */
for (let i = 0 ; i <=22 ; i+=2) { // i is local here
    if (i ===10) continue; // skip , if one statement you can remove -> {}
    console.log(i);
}

//-------------------------------------------------------

const lista=["mohammed" , "hamdy"];
for (let i = 0; i < lista.length; i++) {
    console.log(`index : ${i} -> value : ${lista[i]}`);
}

//-------------------------------------------------------

/* While Loop */
let i = 0; // i is global here
do {
    if (i > 10) break; // exit 
    console.log(i);
    i+=2;
}
while (i <= 20) {
    // if (i > 10) break; // exit 
    // console.log(i);
    // i+=2;
}
//-------------------------------------------------------
/* for of loop */
for (const element of lista) {
    console.log(element);
}

for (const [index , element] of lista.entries()) {
    console.log(`one: index : ${index} -> value : ${element}`);
}
for (const [index , element] of lista) {
    console.log(`two: index : ${index} -> value : ${element}`);
}
//-------------------------------------------------------------
/* for in loop */
for (const index in lista) {
    console.log(`in: index : ${index} -> value : ${lista[index]}`);
}

