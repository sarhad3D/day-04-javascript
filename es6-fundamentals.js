// =============================================
// VAR vs LET vs CONST
// This is the first thing every JS developer
// must understand deeply.
// =============================================

// VAR — the old way. Has problems. Never use it.
var oldVariable = "I'm var";
var oldVariable = "I can be re-declared"; // No error — dangerous!

// LET — use when the value will CHANGE
let score = 0;
score = 10; // Allowed — value changed
score = score + 5; // Allowed
// let score = 20; // ERROR — can't re-declare in same scope

// CONST — use when the value will NOT change (most of the time)
const MAX_SCORE = 100;
const API_URL = "https://api.example.com";
// MAX_SCORE = 200; // ERROR — cannot reassign a const

// IMPORTANT: const with objects and arrays
// The VARIABLE can't be reassigned, but the CONTENTS can change
const user = { name: "sarhad3D", level: 1 };
user.level = 2; // ALLOWED — modifying a property
user.newProp = "hi"; // ALLOWED — adding a property
// user = {};          // ERROR — can't reassign the variable itself

const numbers = [1, 2, 3];
numbers.push(4); // ALLOWED — modifying the array
// numbers = [];       // ERROR — can't reassign

// RULE OF THUMB:
// Use const by default.
// Switch to let only when you know the value needs to change.
// Never use var.

console.log("score:", score);
console.log("user:", user);
console.log("numbers:", numbers);

// =============================================
// TEMPLATE LITERALS
// The modern way to build strings.
// Use backticks ` instead of quotes.
// =============================================

const firstName = "Sarhad";
const bootcampWeek = 1;
const techStack = "MERN";

// OLD WAY — string concatenation (messy, error-prone)
const oldMessage =
  "Hello " +
  firstName +
  "! You are in week " +
  bootcampWeek +
  " of your " +
  techStack +
  " bootcamp.";

// NEW WAY — template literals (clean, readable)
const newMessage = `Hello ${firstName}! You are in week ${bootcampWeek} of your ${techStack} bootcamp.`;

console.log(oldMessage);
console.log(newMessage);
// Both produce: Hello Sarah! You are in week 1 of your MERN bootcamp.

// You can put ANY JavaScript expression inside ${}
const a = 10;
const b = 20;
console.log(`${a} + ${b} = ${a + b}`);
console.log(`Is week 1? ${bootcampWeek === 1 ? "Yes!" : "No"}`);

// Multi-line strings — no more \n needed
const multiLine = `
  Name: ${firstName}
  Week: ${bootcampWeek}
  Stack: ${techStack}
  Status: Learning hard 💪
`;
console.log(multiLine);

// WHY THIS MATTERS FOR REACT:
// In React you'll write things like:
// <div className={`card ${isActive ? 'active' : ''}`}>
// Template literals are everywhere in modern JavaScript.
