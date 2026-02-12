// JavaScript Operators - Complete Program

console.log("=== Arithmetic Operators ===");
let a = 10;
let b = 5;

console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);
console.log("Modulus:", a % b);

console.log("\n=== Assignment Operators ===");
let x = 10;
x += 5;
console.log("x += 5:", x);

x -= 3;
console.log("x -= 3:", x);

console.log("\n=== Comparison Operators ===");
let p = 10;
let q = "10";

console.log("p == q:", p == q);
console.log("p === q:", p === q);
console.log("p != q:", p != q);
console.log("p > 5:", p > 5);
console.log("p < 5:", p < 5);

console.log("\n=== Logical Operators ===");
let age = 20;

console.log("age > 18 && age < 30:", age > 18 && age < 30);
console.log("age > 18 || age < 15:", age > 18 || age < 15);
console.log("!(age > 18):", !(age > 18));

console.log("\n=== Increment / Decrement ===");
let num = 5;
num++;
console.log("After Increment:", num);

num--;
console.log("After Decrement:", num);

console.log("\n=== Ternary Operator ===");
let marks = 45;
let result = marks >= 40 ? "Pass" : "Fail";
console.log("Result:", result);

console.log("\nProgram executed successfully!");
