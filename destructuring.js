// =============================================
// DESTRUCTURING
// Extract values from arrays and objects
// into individual variables.
//
// WHY THIS MATTERS:
// React uses this pattern EVERYWHERE:
// const [count, setCount] = useState(0);
// const { name, email } = user;
// =============================================

// OBJECT DESTRUCTURING
const developer = {
  name: "sarhad3D",
  age: 28,
  bootcamp: "MERN Stack",
  week: 1,
  location: "manchester",
  skills: ["HTML", "CSS", "Git"],
};

// OLD WAY
const oldName = developer.name;
const oldAge = developer.age;

// NEW WAY — destructuring
const { name, age, bootcamp, week } = developer;
console.log(name, age, bootcamp, week);
// Output: sarhad3D 25 MERN Stack 1

// RENAME while destructuring
const { name: devName, location: city } = developer;
console.log(devName, city);
// Output: sarhad3D London

// DEFAULT VALUES — if property doesn't exist
const { name: n, salary = "Not set yet" } = developer;
console.log(n, salary);
// Output: sarhad3D Not set yet

// NESTED destructuring
const company = {
  name: "TechCorp",
  address: {
    city: "London",
    postcode: "EC1A 1BB",
  },
};

const {
  address: { city: companyCity, postcode },
} = company;
console.log(companyCity, postcode);
// Output: London EC1A 1BB

// DESTRUCTURING IN FUNCTION PARAMETERS
// Instead of receiving whole object and using obj.name, obj.age...
function displayDev({ name, bootcamp, week }) {
  console.log(`${name} is in week ${week} of ${bootcamp}`);
}
displayDev(developer);

// =============================================
// ARRAY DESTRUCTURING
// =============================================

const colors = ["red", "green", "blue", "yellow"];

// OLD WAY
const firstColor = colors[0];
const secondColor = colors[1];

// NEW WAY
const [first, second, third] = colors;
console.log(first, second, third);
// Output: red green blue

// SKIP elements with commas
const [primary, , accent] = colors;
console.log(primary, accent);
// Output: red blue

// SWAP TWO VARIABLES — classic interview question
let x = 1;
let y = 2;
[x, y] = [y, x];
console.log(x, y);
// Output: 2 1

// THIS IS EXACTLY HOW REACT HOOKS WORK:
// useState returns an array of [value, setter]
// const [count, setCount] = useState(0);
// 'count' = current value, 'setCount' = function to update it
console.log("\n--- React useState pattern ---");
function useState(initialValue) {
  // Simplified simulation of React's useState
  let value = initialValue;
  const setValue = (newValue) => {
    value = newValue;
  };
  return [value, setValue]; // Returns an ARRAY
}

const [count, setCount] = useState(0);
console.log("count:", count);
setCount(5);
// Note: this simplified version doesn't trigger re-render like real React

// =============================================
// SPREAD OPERATOR ...
// "Spread" an array or object into individual items
// =============================================

// ARRAYS
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

// Combine arrays
const combined = [...arr1, ...arr2];
console.log("\nCombined:", combined);
// Output: [1, 2, 3, 4, 5, 6]

// Copy array (important — avoids mutating originals)
const original = [1, 2, 3];
const copy = [...original];
copy.push(4);
console.log("Original:", original); // [1, 2, 3] — untouched
console.log("Copy:", copy); // [1, 2, 3, 4]

// OBJECTS
const baseUser = { name: "Sarhad", role: "user" };
const adminUser = { ...baseUser, role: "admin", canDelete: true };
console.log("\nbaseUser:", baseUser);
console.log("adminUser:", adminUser);
// adminUser overrides role: "user" with role: "admin"

// THIS IS HOW REACT STATE UPDATES WORK:
// setUser({ ...user, name: "New Name" })
// Spreads all existing properties, then overrides specific ones

// REST OPERATOR (opposite of spread — collects remaining items)
const [head, ...tail] = [1, 2, 3, 4, 5];
console.log("\nhead:", head); // 1
console.log("tail:", tail); // [2, 3, 4, 5]

const { name: userName, ...restOfUser } = developer;
console.log("userName:", userName);
console.log("restOfUser:", restOfUser);
