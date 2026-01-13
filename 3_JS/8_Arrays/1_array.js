let arrONe = Array(1, 2, 3, 4, 5);
let arrTwo = [6, 7, 8, 9, 10];
console.log(arrONe, "\n", arrTwo);

let arr = [1, 2, 3, 4, 5];
console.log(arr[0], arr[1], arr[2], arr[3], arr[4], arr[5]);
arr[5] = 6;
console.log(arr[0], arr[1], arr[2], arr[3], arr[4], arr[5]);


arr.push(7);
arr.unshift(0);
console.log(arr);

arr.pop();
arr.shift();
console.log(arr);

arrBoth = arrONe.concat(arrTwo);
console.log(arrBoth);
console.log(arrBoth.toString());
console.log(arrBoth.length);
console.log(arrBoth[arrBoth.length - 1]);
console.log(arrBoth.join("-"));
console.log(arrBoth.splice(0,10,10,9,8,7,6,5,4,3,2,1)); // splice(start , deleteCount , add , add)
console.log(arrBoth); 
console.log(arrBoth.slice(0 , 5)); 
console.log(arrBoth); 
console.log([5,1,3,2,4].sort());
console.log([1,2,3,4,5].reverse());
console.log([1,2,3,4,5].includes(5));
