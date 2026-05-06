// =============================================
// ASYNCHRONOUS JAVASCRIPT
//
// JavaScript is single-threaded — it can only
// do one thing at a time. But web apps need to:
// - Fetch data from APIs (takes time)
// - Read files (takes time)
// - Wait for user input (takes time)
//
// Async JS lets JavaScript START these tasks
// and continue doing other things while waiting,
// then come back when the task is done.
//
// THREE STAGES OF ASYNC JS:
// 1. Callbacks (old, messy)
// 2. Promises (better)
// 3. Async/Await (modern, clean — what we use)
// =============================================

// -----------------------------------------------
// STAGE 1: CALLBACKS
// Pass a function to be called when task completes.
// Problem: "Callback Hell" when nested deeply.
// -----------------------------------------------
console.log("=== CALLBACKS ===");

function fetchUserOldWay(userId, callback) {
  // Simulate network delay with setTimeout
  setTimeout(() => {
    const user = { id: userId, name: "sarhad3D" };
    callback(null, user); // Convention: (error, result)
  }, 1000);
}

function fetchPostsOldWay(userId, callback) {
  setTimeout(() => {
    const posts = ["Post 1", "Post 2"];
    callback(null, posts);
  }, 1000);
}

// CALLBACK HELL — deeply nested, hard to read
fetchUserOldWay(1, (err, user) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log("Got user:", user.name);

  fetchPostsOldWay(user.id, (err, posts) => {
    if (err) {
      console.error(err);
      return;
    }
    console.log("Got posts:", posts);
    // Imagine MORE nesting here... it gets ugly fast
  });
});

// -----------------------------------------------
// STAGE 2: PROMISES
// An object representing a future value.
// States: pending → fulfilled OR rejected
// -----------------------------------------------
console.log("\n=== PROMISES ===");

// Creating a Promise
function fetchUser(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId > 0) {
        // Success — call resolve() with the result
        resolve({ id: userId, name: "sarhad3D", role: "developer" });
      } else {
        // Failure — call reject() with an error
        reject(new Error("Invalid user ID"));
      }
    }, 500);
  });
}

function fetchPosts(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, title: "My first blog post", userId },
        { id: 2, title: "Learning JavaScript", userId },
      ]);
    }, 500);
  });
}

// Using Promises with .then() and .catch()
fetchUser(1)
  .then((user) => {
    console.log("User:", user.name);
    return fetchPosts(user.id); // Return next promise
  })
  .then((posts) => {
    console.log(
      "Posts:",
      posts.map((p) => p.title),
    );
  })
  .catch((error) => {
    console.error("Error:", error.message);
  });

// Test rejection
fetchUser(-1)
  .then((user) => console.log(user))
  .catch((error) => console.log("Caught error:", error.message));

// Promise.all — run multiple promises SIMULTANEOUSLY
// Faster than running them one after another
Promise.all([fetchUser(1), fetchPosts(1)]).then(([user, posts]) => {
  // Destructuring the results array
  console.log("\nPromise.all result:");
  console.log("  User:", user.name);
  console.log("  Posts:", posts.length);
});

// -----------------------------------------------
// STAGE 3: ASYNC / AWAIT
// Syntactic sugar over Promises.
// Makes async code LOOK like synchronous code.
// This is what you'll use in 95% of real code.
// -----------------------------------------------
console.log("\n=== ASYNC/AWAIT ===");

// async keyword makes a function return a Promise
// await keyword pauses execution until Promise resolves
async function loadUserData(userId) {
  try {
    // await pauses here until fetchUser resolves
    // Looks synchronous but IS asynchronous
    const user = await fetchUser(userId);
    console.log("\nAsync - Got user:", user.name);

    // Then awaits this
    const posts = await fetchPosts(user.id);
    console.log("Async - Got posts:", posts.length);

    // Can use user and posts together
    return { user, posts };
  } catch (error) {
    // try/catch replaces .catch() — cleaner error handling
    console.error("Async error:", error.message);
    throw error; // Re-throw if needed
  }
}

// Call the async function
loadUserData(1).then((data) => {
  if (data) {
    console.log(
      "Final data:",
      data.user.name,
      "has",
      data.posts.length,
      "posts",
    );
  }
});

// Parallel execution with async/await (same as Promise.all)
async function loadAllData() {
  try {
    // Run BOTH simultaneously — faster than sequential awaits
    const [user, posts] = await Promise.all([fetchUser(1), fetchPosts(1)]);
    console.log("\nParallel load complete:", user.name, posts.length, "posts");
  } catch (error) {
    console.error(error);
  }
}

loadAllData();

// -----------------------------------------------
// REAL WORLD: fetch() API
// This is how you get data from real APIs in the browser.
// In Node.js, we use the 'node-fetch' package or built-in fetch.
//
// We'll use this pattern constantly in React:
// -----------------------------------------------

/*
// This runs in the browser or Node.js 18+
async function getWeather(city) {
  try {
    // fetch() returns a Promise
    const response = await fetch(`https://api.weather.com/${city}`);

    // Check if request was successful
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    // .json() also returns a Promise — parse the response body
    const data = await response.json();
    return data;

  } catch (error) {
    console.error("Failed to fetch weather:", error);
  }
}
*/

// SIMULATED fetch for Node.js practice
async function simulateFetch(url) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        ok: true,
        status: 200,
        json: () =>
          Promise.resolve({
            data: `Response from ${url}`,
            timestamp: new Date().toISOString(),
          }),
      });
    }, 300);
  });
}

async function getData() {
  const response = await simulateFetch("https://api.example.com/users");
  if (!response.ok) throw new Error("Request failed");
  const data = await response.json();
  console.log("\nSimulated fetch result:", data);
}

getData();
