// grade.js - grade for a score from 0 to 100
const score = 87;
let grade;
if (score >= 91) {
  grade = "A";
}
else if (score >=81) {
    grade = "B";
}
else if (score >=71) {
    grade = "C";
}
else if (score >=51) {
   grade ="D";
}
else {
    grade= "F"
}

const result = score >= 51 ? "passed" : "not passed"

console.log (`Score: ${score}`);
console.log (`Your grade: ${grade}`);
console.log (`Exam status: ${result}`);

switch (grade) {
    case "A":
        console.log ("Excellent work!");
    break
    case "B":
        console.log ("Good Job!");
    break
    case "C":
        console.log ("Good Effort!");
    break
    case "D":
        console.log ("You passed, but keep improving!");
    break
    case "F":
       console.log("Unfortunately, you failed.");
       break
    default:
      console.log("Invalid grade.");
}
