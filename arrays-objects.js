// =============================================
// ARRAY METHODS — The Core Six
// Master these and React becomes much easier.
// Every React component that renders lists
// uses these methods.
// =============================================

const students = [
  { id: 1, name: "Alice", score: 92, passed: true, grade: "A" },
  { id: 2, name: "Bob", score: 45, passed: false, grade: "F" },
  { id: 3, name: "Charlie", score: 78, passed: true, grade: "C" },
  { id: 4, name: "Diana", score: 88, passed: true, grade: "B" },
  { id: 5, name: "Eve", score: 55, passed: false, grade: "D" },
];

// -----------------------------------------------
// MAP — Transform every element. Returns NEW array.
// Same length as original.
// React equivalent: rendering a list of components
// -----------------------------------------------
const names = students.map((student) => student.name);
console.log("Names:", names);
// ["Alice", "Bob", "Charlie", "Diana", "Eve"]

const scoreReport = students.map((student) => ({
  name: student.name,
  result: student.passed ? "✅ Passed" : "❌ Failed",
}));
console.log("\nScore report:");
scoreReport.forEach((r) => console.log(`  ${r.name}: ${r.result}`));

// IN REACT THIS LOOKS LIKE:
// students.map(student => (
//   <StudentCard key={student.id} name={student.name} />
// ))

// -----------------------------------------------
// FILTER — Keep elements that pass a test. Returns NEW array.
// Can be shorter or longer (but usually shorter).
// -----------------------------------------------
const passedStudents = students.filter((student) => student.passed);
console.log("\nPassed students:", passedStudents.length);

const highScorers = students.filter((student) => student.score >= 80);
console.log(
  "High scorers:",
  highScorers.map((s) => s.name),
);

// -----------------------------------------------
// REDUCE — Boil array down to a single value.
// Most powerful but hardest to grasp initially.
// -----------------------------------------------
const totalScore = students.reduce((accumulator, student) => {
  return accumulator + student.score;
}, 0); // 0 is the starting value of accumulator

console.log("\nTotal score:", totalScore);
console.log("Average score:", (totalScore / students.length).toFixed(1));

// Reduce to build an object (grouping by grade)
const byGrade = students.reduce((groups, student) => {
  const grade = student.grade;
  // If this grade key doesn't exist yet, create empty array
  if (!groups[grade]) groups[grade] = [];
  groups[grade].push(student.name);
  return groups;
}, {});

console.log("\nGrouped by grade:", byGrade);

// -----------------------------------------------
// FIND — Returns first element that passes test (or undefined)
// -----------------------------------------------
const alice = students.find((student) => student.name === "Alice");
console.log("\nFound Alice:", alice);

const notFound = students.find((student) => student.name === "Zara");
console.log("Found Zara:", notFound); // undefined

// -----------------------------------------------
// SOME — Returns true if AT LEAST ONE element passes
// EVERY — Returns true if ALL elements pass
// -----------------------------------------------
const anyFailed = students.some((student) => !student.passed);
console.log("\nAny failed?", anyFailed); // true

const allPassed = students.every((student) => student.passed);
console.log("All passed?", allPassed); // false

// -----------------------------------------------
// SORT — Sorts the array (MUTATES original — be careful!)
// -----------------------------------------------
const sortedByScore = [...students] // Spread to avoid mutating original
  .sort((a, b) => b.score - a.score); // b - a = descending

console.log("\nRanking:");
sortedByScore.forEach((student, index) => {
  console.log(`  ${index + 1}. ${student.name}: ${student.score}`);
});

// -----------------------------------------------
// CHAINING — Combine methods elegantly
// This is standard professional JavaScript
// -----------------------------------------------
const topPerformersReport = students
  .filter((s) => s.passed) // Keep only passed
  .sort((a, b) => b.score - a.score) // Sort highest first
  .map((s) => `${s.name} (${s.score})`) // Format as string
  .join(", "); // Join into one string

console.log("\nTop performers:", topPerformersReport);

// =============================================
// OBJECTS — Advanced Patterns
// =============================================

// Object.keys(), Object.values(), Object.entries()
const techStack = {
  frontend: "React",
  backend: "Node.js + Express",
  database: "MongoDB",
  deployment: "Vercel + MongoDB Atlas",
};

console.log("\nObject.keys:", Object.keys(techStack));
console.log("Object.values:", Object.values(techStack));
console.log("Object.entries:", Object.entries(techStack));

// Iterate over an object
Object.entries(techStack).forEach(([layer, technology]) => {
  console.log(`  ${layer}: ${technology}`);
});

// Object.assign — merge objects (older way)
const defaults = { theme: "dark", language: "en", notifications: true };
const userPrefs = { theme: "light", fontSize: 16 };
const finalConfig = Object.assign({}, defaults, userPrefs);
console.log("\nMerged config:", finalConfig);

// Spread is the modern way (same result)
const finalConfigModern = { ...defaults, ...userPrefs };
console.log("Spread merged:", finalConfigModern);

// Check if property exists
console.log("\n'theme' in techStack:", "theme" in finalConfig); // true
console.log("hasOwnProperty:", finalConfig.hasOwnProperty("theme")); // true
