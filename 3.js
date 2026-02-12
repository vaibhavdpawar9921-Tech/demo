// Grade Calculator with Validation

let marks = 82;   // Change marks to test (0 - 100)

if (marks < 0 || marks > 100) {
    console.log("Invalid marks");
} else if (marks >= 90 && marks <= 100) {
    console.log("Grade: A");
} else if (marks >= 75 && marks <= 89) {
    console.log("Grade: B");
} else if (marks >= 60 && marks <= 74) {
    console.log("Grade: C");
} else if (marks >= 40 && marks <= 59) {
    console.log("Grade: D");
} else {
    console.log("Fail");
}
