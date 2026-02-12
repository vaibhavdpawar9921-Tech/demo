// Simple Calculator using operators

let num1 = 20;
let num2 = 5;
let operator = "/";   // +  -  *  /

if (operator === "+") {
    console.log("Result:", num1 + num2);
} else if (operator === "-") {
    console.log("Result:", num1 - num2);
} else if (operator === "*") {
    console.log("Result:", num1 * num2);
} else if (operator === "/") {
    if (num2 === 0) {
        console.log("Cannot divide by zero");
    } else {
        console.log("Result:", num1 / num2);
    }
} else {
    console.log("Invalid operator");
}
