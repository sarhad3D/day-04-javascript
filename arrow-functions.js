// =============================================
// ARROW FUNCTIONS
// The modern, shorter way to write functions.
// Used constantly in React (event handlers,
// array methods, hooks).
// =============================================

// TRADITIONAL FUNCTION — still valid, still used
function greet(name) {
  return `Hello, ${name}!`;
}

// ARROW FUNCTION — same thing, shorter syntax
const greetArrow = (name) => {
  return `Hello, ${name}!`;
};

// IMPLICIT RETURN — when function body is a single expression,
// you can remove the curly braces AND the return keyword
const greetShort = (name) => `Hello, ${name}!`;

// SINGLE PARAMETER — can remove parentheses
const double = (n) => n * 2;

// NO PARAMETERS — must keep empty parentheses
const getTimestamp = () => new Date().toISOString();

// MULTIPLE PARAMETERS — must keep parentheses
const add = (a, b) => a + b;

// Test them all
console.log(greet("sarhad3D"));
console.log(greetArrow("sarhad3D"));
console.log(greetShort("sarhad3D"));
console.log(double(7));
console.log(getTimestamp());
console.log(add(5, 3));

// =============================================
// THE CRITICAL DIFFERENCE: 'this' keyword
// Arrow functions DON'T have their own 'this'.
// They inherit 'this' from the surrounding code.
// This matters a lot in React class components
// and event handlers.
// =============================================

// Traditional function — 'this' changes based on how it's called
function Timer() {
  this.seconds = 0;

  // PROBLEM: inside setInterval, 'this' is no longer the Timer object
  // Traditional function would break here
  setInterval(() => {
    // Arrow function FIXES this — inherits 'this' from Timer
    this.seconds++;
    if (this.seconds <= 3) {
      console.log(`Timer: ${this.seconds}s`);
    }
  }, 1000);
}

// new Timer(); // Uncomment to test — counts 1s, 2s, 3s

// =============================================
// ARROW FUNCTIONS IN ARRAY METHODS
// This is where you'll use them most in React
// =============================================

const developers = ["Alice", "Bob", "Charlie", "David"];

// map() — transforms every element, returns new array
const greetings = developers.map((dev) => `Hello, ${dev}!`);
console.log("\nGreetings:", greetings);

// filter() — keeps elements that pass a test
const longNames = developers.filter((dev) => dev.length > 4);
console.log("Long names:", longNames);

// find() — returns first element that passes a test
const found = developers.find((dev) => dev.startsWith("C"));
console.log("Found:", found);

// forEach() — runs a function for each element (no return value)
console.log("\nAll developers:");
developers.forEach((dev, index) => {
  console.log(`  ${index + 1}. ${dev}`);
});
