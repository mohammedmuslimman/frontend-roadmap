let sum = 10 + 20;
console.log("sum : ", sum);
//----------------------------------------------------------------
let Sum = "10" + 10;
console.log("Sum : ", Sum);
//----------------------------------------------------------------
let sub = "10" - 10;
console.log("sub : ", sub);
//----------------------------------------------------------------
let multi = "10" * 10;
console.log("multi : ", multi);
let multiple = "mohammed" * 3;
console.log("multiple :", multiple);
//----------------------------------------------------------------
let div = "10" / 10;
console.log("div : ", div);
//----------------------------------------------------------------
let rem = "10" % -9;
console.log("rem : ", rem);
let remainder = "-10" % 9;
console.log("remainder : ", remainder);
//----------------------------------------------------------------
console.log(Infinity % 2); //NaN
console.log(Infinity % Infinity); //NaN
console.log(10 % 0); //NaN
//----------------------------------------------------------------
console.log(10 % Infinity); //10;
console.log(0 % 10); //0
//----------------------------------------------------------------
let a = 10,
  b = 20,
  c = 30;
a = b = c; // all variables are 30
console.log("a : ", a, " b : ", b, " c : ", c);
console.log(-c); //-30;
//----------------------------------------------------------------
console.log("false : ", +false); //0
console.log("true : " + true); //true
//----------------------------------------------------------------
let x = 10;
let X = ++x; //X = x + 1 and then x = x + 1;
console.log("x : ", x, " X : ", X);
//----------------------------------------------------------------
let y = 10;
let Y = y++ + 1; // Y = y + 1 and then y = y + 1
console.log("y : ", y, " Y : ", Y);
//----------------------------------------------------------------
console.log(null == undefined); //true
console.log(NaN == NaN); //false
//----------------------------------------------------------------
console.log("10" == 10); //true
console.log("10" === 10); //false
//----------------------------------------------------------------
console.log(true || false); //true
console.log(true && false); //false
//----------------------------------------------------------------
console.log("exponentiation : ", 2 ** 2);
console.log("power : ", Math.pow(2, 2));
