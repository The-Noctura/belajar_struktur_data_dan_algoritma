// log
console.log("Hello World");

// variabels

let something = 100;
console.log(something);

// const some = 100;
// some = 150;
// console.log(some);

const phi = 3.14;
console.log(phi);

let sum = 5;
sum = 10;
console.log(sum);

console.log("===============================================");

// tipe data primitif

// 1. string
const name = "noctura";
const language = "javascript";
const channel = `CodeEvolution`;

// 2. number
const total = 0;
const PI = 3.14;

// 3. Boolean
const IsEmpty = true;
const IsNew = false;

// 4. undefined
let result;
console.log(result);

const res = undefined;

// 5. null
const data = null;

console.log("===============================================");

// tipe data tidak primitif

// object
const person = {
  firstName: "Bruce",
  lastName: "Wayne",
  age: 30,
};

console.log(person.firstName);

// array
const oddNumbers = [1, 3, 5, 7, 9];
console.log(oddNumbers[0]);

console.log("===============================================");

// javascript adalah bahasa dinamis
// ini bisa
let a = 10;
a = "sup";
a = true;
console.log(a);

console.log("===============================================");

// operators

// assignment operators
let x = 10;
let y = 5;

// arithmetic operators
console.log(x + y);
console.log(x - y);
console.log(x * y);
console.log(x / y);
console.log(x % y);

console.log(++x);
console.log(--y);

// comparison operators
console.log(x == y);
console.log(x != y);
console.log(x === y);
console.log(x !== y);
console.log(x > y);
console.log(x >= y);
console.log(x < y);
console.log(x <= y);

// logical operators
const isValidNumber = x > 8 && 8 > y;
const isValidNumber2 = x > 20 || 8 > y;

const isValid = true;
console.log(!isValid);

// string operators
console.log("Bruce" + "Wayne");

// other operators
const isEven = 10 % 2 === 0 ? "Number is Even" : "Number is Odd";

console.log("===============================================");

// Type Conversion

// Implicit conversion => automatically
console.log(2 + "3");
console.log("3" - "2");
console.log("3" * "2");
console.log("3" / "2");
console.log("bruce" - "wayne");
console.log(5 - true);
console.log(5 - false);
console.log(5 - null);
console.log(5 - undefined);

// Explicit conversion => manually
console.log(Number("5"));
console.log(Number(true));
console.log(Number(false));
console.log(parseInt("5"));
console.log(parseInt("true"));
console.log(parseInt("false"));
console.log(String(500));
console.log(String(true));
console.log(String(false));

console.log("===============================================");

// Equality
let var1 = 10;
let var2 = "10";

// == (allows coercion)
console.log(var1 == var2);

// === (does not allow coercion)
console.log(var1 === var2);

console.log("===============================================");

// Conditional Statements

// if and else and else if
const num = 5;
if (num > 0) {
  console.log("number is positive");
} else if (num < 0) {
  console.log("number is not positive");
} else {
  console.log("number is zero");
}

// switch
const color = "red";

switch (color) {
  case "red":
    console.log("the color is red");
    break;
  case "yellow":
    console.log("the color is yellow");
  default:
    console.log("you dont have color");
}

console.log("===============================================");

// looping code

// 1. for loop
// for (initializer; condition; fina-expresion){
//   // code to run
// }
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// 2. while loop
// initializer
// while(condition) {
// // code to run
//
// final-expression
// }
let index = 1;
while (index <= 5) {
  console.log("number " + index);

  index++;
}

// 3. do..while loop
// initializer
// do {
// // code to run
//
// final-exprsion
// }
let i2 = 6;
do {
  console.log(i2);
  i2++;
} while (i2 <= 5);

// 4 for..of loop
// for (const item of array) {
// // code to run
// }
const arrayOFNumber = [1, 2, 3, 4, 5];
for (const item of arrayOFNumber) {
  console.log("number " + item);
}

console.log("===============================================");

// function
// function name (param1, param2, param3) {
// // code to run
// }

function greet(username) {
  console.log("Good Morning " + username);
}

greet("The Noctura");

function add(a, b) {
  return a + b;
}

console.log(add(4, 5));

const arrowSum = (a, b) => a + b;
console.log(arrowSum(5, 6));

const addFive = (num) => num + 5;
console.log(addFive(3));
