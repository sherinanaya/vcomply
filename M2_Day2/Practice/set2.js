const students = [
  { name: "Sherin", marks: 52 },
  { name: "Sharon", marks: 98 },
  { name: "Jeffry", marks: 67 }
];

console.log("Question 1");
const passed = students.filter(s => s.marks >= 40).map(s => s.name);
console.log("Students who passed:", passed);
console.log("----------------------------------------------------------");

console.log("Question 2");
const total = students.reduce((sum, s) => sum + s.marks, 0);
console.log("Class Average:", (total / students.length).toFixed(2));
console.log("----------------------------------------------------------");

console.log("Question 3");
const sorted = students.toSorted((a, b) => b.marks - a.marks);
console.log("Students sorted by marks:", sorted);
console.log("----------------------------------------------------------");

console.log("Question 4");
function getGrade(marks) {
  if (marks >= 80) return "A";
  if (marks >= 60) return "B";
  if (marks >= 40) return "C";
  return "F";
}

const graded = students.map(s => ({ ...s, grade: getGrade(s.marks) }));
console.log("Students with grades:", graded);
console.log("Original student list:", students);
console.log("----------------------------------------------------------");