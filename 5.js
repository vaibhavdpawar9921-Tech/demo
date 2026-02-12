// Voting Eligibility Check

let age = 20;          // Change age to test
let isCitizen = true; // true or false

if (age < 0) {
    console.log("Invalid age");
} else if (age >= 18 && isCitizen === true) {
    console.log("You are eligible to vote");
} else if (age >= 18 && isCitizen === false) {
    console.log("You are not eligible to vote (Not a citizen)");
} else {
    console.log("You are not eligible to vote (Under 18)");
}
