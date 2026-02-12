// Leap Year Checker

let year = 2024;   // Change year to test

if (year <= 0) {
    console.log("Invalid year");
} else if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
    console.log(year + " is a Leap Year");
} else {
    console.log(year + " is NOT a Leap Year");
}
