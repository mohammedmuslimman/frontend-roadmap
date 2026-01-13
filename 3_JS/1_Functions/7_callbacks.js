function display(innerDisplay) {
    innerDisplay();
}

display(() => console.log("this is call back"));


function doLog(num1,num2,value) {
    console.log(`the sum of ${num1} + ${num2} == ${value}`);
}
function calculate(n1,n2,print) {
    const sum = n1 + n2;
    print(n1,n2,sum);
}
calculate(3,5,doLog);

let message = () => console.log("wait 3 seconds to see the message");
setTimeout(message,3000);
setTimeout(() => console.log("Asynchronous"),4000);


