// grade.js - grade for a score from 0 to 100;
const score = 75;
let grade;

if (score >= 91) {
    grade = "A";
}
else if (score >= 81) {
    grade = "B";
}
else if (score >= 71) {
    grade = "C";
}
else if (score >= 61) {
    grade = "D";
}
else if (score >= 51) {
    grade = "E";
}
else {
    grade = "F";
}
let status = (grade === "F") ? "not passed" : "passed";
console.log("Grade: " + grade + ", Status: " + status);
switch (grade) {
    case "A":
        console.log("Excellent!");
        break;
    case "B":
        console.log("Good job!");
        break;
    case "C":
        console.log("Not bad.");
        break;
    case "D":
        console.log("You need to improve.");
        break;
    case "E":
        console.log("You almost failed.");
        break;
    case "F":
        console.log("You failed.");
        break;
    default:
        console.log("Invalid grade.");
        break;
}