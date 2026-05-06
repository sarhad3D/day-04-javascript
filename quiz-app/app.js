// =============================================
// JAVASCRIPT QUIZ APP
// Built with vanilla JS applying all Day 4 concepts:
// - const/let, arrow functions, template literals
// - Arrays: map, filter, sort
// - Objects and destructuring
// - Closures and state management
// - DOM manipulation
// - setTimeout / setInterval (async patterns)
// =============================================

// =============================================
// QUIZ DATA — Array of objects
// Each question uses: objects, arrays, strings
// =============================================
const QUESTIONS = [
  {
    id: 1,
    category: "Variables",
    question:
      "Which keyword should you use by default when declaring variables in modern JavaScript?",
    options: ["var", "let", "const", "define"],
    correct: 2, // index of correct option
    explanation:
      "Use 'const' by default. Switch to 'let' only when the value needs to change. Never use 'var' in modern JS.",
  },
  {
    id: 2,
    category: "Arrow Functions",
    question:
      "What is the shorthand (implicit return) arrow function for: function double(n) { return n * 2; }",
    options: [
      "const double = (n) { n * 2 }",
      "const double = n => n * 2",
      "const double = n -> n * 2",
      "const double = (n) => { n * 2 }",
    ],
    correct: 1,
    explanation:
      "When an arrow function has a single expression, you can omit the curly braces and 'return' keyword. This is called an implicit return.",
  },
  {
    id: 3,
    category: "Array Methods",
    question:
      "Which array method transforms every element and returns a NEW array of the SAME length?",
    options: ["filter()", "reduce()", "map()", "find()"],
    correct: 2,
    explanation:
      "map() transforms every element and always returns a new array with the same number of elements. It's used in React to render lists of components.",
  },
  {
    id: 4,
    category: "Destructuring",
    question:
      "In React, useState(0) returns [value, setter]. How do you correctly destructure this?",
    options: [
      "const {count, setCount} = useState(0)",
      "const [count, setCount] = useState(0)",
      "const (count, setCount) = useState(0)",
      "let count, setCount = useState(0)",
    ],
    correct: 1,
    explanation:
      "Array destructuring uses square brackets []. useState returns an array, so we use [count, setCount]. Object destructuring uses curly braces {}.",
  },
  {
    id: 5,
    category: "Spread Operator",
    question: "What does [...arr1, ...arr2] do?",
    options: [
      "Multiplies two arrays together",
      "Creates a nested array [[arr1], [arr2]]",
      "Combines both arrays into one new array",
      "Removes duplicates from both arrays",
    ],
    correct: 2,
    explanation:
      "The spread operator (...) expands an array into individual elements. Spreading two arrays into one array combines them: [1,2,3] and [4,5,6] becomes [1,2,3,4,5,6].",
  },
  {
    id: 6,
    category: "Async JavaScript",
    question: "What is the correct way to handle errors with async/await?",
    options: [
      ".catch() after the await call",
      "try { await ... } catch(error) { ... }",
      "async.error(handler)",
      "await.onError(handler)",
    ],
    correct: 1,
    explanation:
      "With async/await, use try/catch blocks for error handling. This makes async code look and behave like synchronous code, which is much easier to read.",
  },
  {
    id: 7,
    category: "Template Literals",
    question: "Which is the correct template literal syntax?",
    options: [
      '"Hello ${name}"',
      "'Hello ${name}'",
      "`Hello ${name}`",
      "`Hello {name}`",
    ],
    correct: 2,
    explanation:
      "Template literals use backticks (`) not quotes. Variable interpolation uses ${} syntax inside the backticks. Single and double quotes treat ${} as plain text.",
  },
  {
    id: 8,
    category: "Array Methods",
    question:
      "Which method returns the FIRST element that passes a test, or undefined if none do?",
    options: ["filter()", "map()", "some()", "find()"],
    correct: 3,
    explanation:
      "find() returns the first matching element (or undefined). filter() returns ALL matching elements as an array. some() returns true/false. map() transforms all elements.",
  },
  {
    id: 9,
    category: "Promises",
    question: "What does Promise.all([p1, p2, p3]) do?",
    options: [
      "Runs promises one after another sequentially",
      "Runs all promises simultaneously and waits for all to complete",
      "Returns whichever promise finishes first",
      "Cancels other promises when one completes",
    ],
    correct: 1,
    explanation:
      "Promise.all() runs multiple promises in PARALLEL (simultaneously) and waits for ALL of them to complete. This is faster than sequential awaits when the operations are independent.",
  },
  {
    id: 10,
    category: "ES6+",
    question: "What does the 'const { name, age } = user' syntax do?",
    options: [
      "Creates a copy of the user object",
      "Deletes name and age from user",
      "Extracts name and age from user into separate variables",
      "Checks if user has name and age properties",
    ],
    correct: 2,
    explanation:
      "This is object destructuring — it extracts properties from an object into individual variables. Equivalent to: const name = user.name; const age = user.age; but more concise.",
  },
];

// =============================================
// STATE — The single source of truth
// All app data lives in one object.
// This pattern is the foundation of React state.
// =============================================
let state = {
  currentQuestion: 0,
  score: 0,
  answers: [], // Stores { questionId, chosen, correct, timeTaken }
  timeLeft: 20,
  timerInterval: null, // Holds the setInterval reference
  questionStartTime: null,
};

// =============================================
// DOM REFERENCES — Grab elements once, reuse them
// More efficient than querying DOM repeatedly
// =============================================
const screens = {
  start: document.getElementById("start-screen"),
  quiz: document.getElementById("quiz-screen"),
  results: document.getElementById("results-screen"),
  review: document.getElementById("review-screen"),
};

const elements = {
  startBtn: document.getElementById("start-btn"),
  retryBtn: document.getElementById("retry-btn"),
  reviewBtn: document.getElementById("review-btn"),
  backBtn: document.getElementById("back-btn"),
  questionCounter: document.getElementById("question-counter"),
  scoreDisplay: document.getElementById("score-display"),
  progressFill: document.getElementById("progress-fill"),
  timerFill: document.getElementById("timer-fill"),
  timerText: document.getElementById("timer-text"),
  questionCategory: document.getElementById("question-category"),
  questionText: document.getElementById("question-text"),
  optionsGrid: document.getElementById("options-grid"),
  resultsEmoji: document.getElementById("results-emoji"),
  resultsTitle: document.getElementById("results-title"),
  scorePercent: document.getElementById("score-percent"),
  correctCount: document.getElementById("correct-count"),
  wrongCount: document.getElementById("wrong-count"),
  timeStat: document.getElementById("time-stat"),
  resultsMessage: document.getElementById("results-message"),
  reviewList: document.getElementById("review-list"),
};

// =============================================
// UTILITY FUNCTIONS
// Small, reusable functions — good practice
// =============================================

// Show one screen, hide all others
const showScreen = (screenName) => {
  Object.values(screens).forEach((screen) => screen.classList.add("hidden"));
  screens[screenName].classList.remove("hidden");
};

// Shuffle array — Fisher-Yates algorithm
// Used to randomize answer options
const shuffle = (array) => {
  const arr = [...array]; // Copy to avoid mutating original
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]]; // Array destructuring swap
  }
  return arr;
};

// =============================================
// TIMER FUNCTIONS
// =============================================
const startTimer = () => {
  state.timeLeft = 20;
  state.questionStartTime = Date.now();
  updateTimerUI();

  // setInterval calls the function every 1000ms (1 second)
  state.timerInterval = setInterval(() => {
    state.timeLeft--;
    updateTimerUI();

    // Time's up
    if (state.timeLeft <= 0) {
      clearInterval(state.timerInterval);
      handleTimeout();
    }
  }, 1000);
};

const stopTimer = () => {
  clearInterval(state.timerInterval);
};

const updateTimerUI = () => {
  const percent = (state.timeLeft / 20) * 100;
  elements.timerFill.style.width = `${percent}%`;
  elements.timerText.textContent = `${state.timeLeft}s`;

  // Change colour based on urgency
  elements.timerFill.className = "timer-fill";
  if (state.timeLeft <= 5) elements.timerFill.classList.add("danger");
  else if (state.timeLeft <= 10) elements.timerFill.classList.add("warning");
};

// =============================================
// QUIZ LOGIC FUNCTIONS
// =============================================

const loadQuestion = () => {
  const question = QUESTIONS[state.currentQuestion];
  const progress = (state.currentQuestion / QUESTIONS.length) * 100;

  // Update header
  elements.questionCounter.textContent = `Question ${state.currentQuestion + 1} of ${QUESTIONS.length}`;
  elements.scoreDisplay.textContent = `Score: ${state.score}`;
  elements.progressFill.style.width = `${progress}%`;

  // Update question content
  elements.questionCategory.textContent = question.category;
  elements.questionText.textContent = question.question;

  // Build option buttons dynamically using map()
  elements.optionsGrid.innerHTML = question.options
    .map(
      (option, index) => `
      <button 
        class="option-btn" 
        data-index="${index}"
        onclick="handleAnswer(${index})"
      >
        ${option}
      </button>
    `,
    )
    .join(""); // join('') removes commas between array elements

  startTimer();
};

const handleAnswer = (chosenIndex) => {
  stopTimer();

  const question = QUESTIONS[state.currentQuestion];
  const isCorrect = chosenIndex === question.correct;
  const timeTaken = Math.round((Date.now() - state.questionStartTime) / 1000);

  // Record answer
  state.answers.push({
    questionId: question.id,
    chosen: chosenIndex,
    correct: question.correct,
    isCorrect,
    timeTaken,
  });

  if (isCorrect) state.score++;

  // Visual feedback — colour all buttons
  const buttons = elements.optionsGrid.querySelectorAll(".option-btn");

  buttons.forEach((btn, index) => {
    btn.disabled = true;
    if (index === question.correct) btn.classList.add("correct");
    else if (index === chosenIndex && !isCorrect) btn.classList.add("wrong");
  });

  // Move to next question after delay
  setTimeout(() => {
    state.currentQuestion++;
    if (state.currentQuestion < QUESTIONS.length) {
      loadQuestion();
    } else {
      showResults();
    }
  }, 1500);
};

const handleTimeout = () => {
  // Record a timed-out answer
  state.answers.push({
    questionId: QUESTIONS[state.currentQuestion].id,
    chosen: -1, // -1 means no answer given
    correct: QUESTIONS[state.currentQuestion].correct,
    isCorrect: false,
    timeTaken: 20,
  });

  // Reveal correct answer
  const buttons = elements.optionsGrid.querySelectorAll(".option-btn");
  buttons.forEach((btn, index) => {
    btn.disabled = true;
    if (index === QUESTIONS[state.currentQuestion].correct) {
      btn.classList.add("reveal");
    }
  });

  setTimeout(() => {
    state.currentQuestion++;
    if (state.currentQuestion < QUESTIONS.length) {
      loadQuestion();
    } else {
      showResults();
    }
  }, 1500);
};

// =============================================
// RESULTS SCREEN
// Uses reduce() and filter() to calculate stats
// =============================================
const showResults = () => {
  const total = QUESTIONS.length;
  const correct = state.answers.filter((a) => a.isCorrect).length;
  const wrong = total - correct;
  const percent = Math.round((correct / total) * 100);

  // Average time using reduce()
  const avgTime = Math.round(
    state.answers.reduce((sum, a) => sum + a.timeTaken, 0) / total,
  );

  // Determine result tier
  let emoji, title, message;
  if (percent >= 90) {
    emoji = "🏆";
    title = "Outstanding!";
    message =
      "Exceptional score! You have a strong grasp of modern JavaScript. You're well-prepared for React next week.";
  } else if (percent >= 70) {
    emoji = "🎉";
    title = "Great Work!";
    message =
      "Solid understanding of the fundamentals. Review the questions you missed, then you're ready for Week 2.";
  } else if (percent >= 50) {
    emoji = "📚";
    title = "Keep Studying";
    message =
      "You're getting there! Re-read the sections on arrow functions, destructuring, and async/await before moving on.";
  } else {
    emoji = "💪";
    title = "Don't Give Up!";
    message =
      "JavaScript takes time to click. Go back through today's exercises, run the code examples again, and retry.";
  }

  // Update DOM
  elements.resultsEmoji.textContent = emoji;
  elements.resultsTitle.textContent = title;
  elements.scorePercent.textContent = `${percent}%`;
  elements.correctCount.textContent = correct;
  elements.wrongCount.textContent = wrong;
  elements.timeStat.textContent = `${avgTime}s`;
  elements.resultsMessage.textContent = message;

  showScreen("results");
};

// =============================================
// REVIEW SCREEN
// Shows every question with your answer
// =============================================
const showReview = () => {
  // Map answers to review items — chaining map() with join()
  elements.reviewList.innerHTML = QUESTIONS.map((question, index) => {
    const answer = state.answers[index];
    const isCorrect = answer?.isCorrect;
    const chosenText =
      answer?.chosen === -1
        ? "⏰ Time's up — no answer"
        : question.options[answer?.chosen];
    const correctText = question.options[question.correct];

    return `
      <div class="review-item ${isCorrect ? "correct-item" : "wrong-item"}">
        <div class="review-q">
          ${isCorrect ? "✅" : "❌"} Q${index + 1}: ${question.question}
        </div>
        <div class="review-answer">
          Your answer: <span class="${isCorrect ? "correct" : "wrong"}">
            ${chosenText}
          </span>
        </div>
        ${
          !isCorrect
            ? `
          <div class="review-answer">
            Correct answer: <span class="correct">${correctText}</span>
          </div>
        `
            : ""
        }
        <div class="review-explanation">
          💡 ${question.explanation}
        </div>
      </div>
    `;
  }).join("");

  showScreen("review");
};

// =============================================
// RESET — start over from scratch
// Resets state object to initial values
// =============================================
const resetQuiz = () => {
  state = {
    currentQuestion: 0,
    score: 0,
    answers: [],
    timeLeft: 20,
    timerInterval: null,
    questionStartTime: null,
  };
};

// =============================================
// EVENT LISTENERS
// Connect buttons to functions
// =============================================
elements.startBtn.addEventListener("click", () => {
  resetQuiz();
  showScreen("quiz");
  loadQuestion();
});

elements.retryBtn.addEventListener("click", () => {
  resetQuiz();
  showScreen("quiz");
  loadQuestion();
});

elements.reviewBtn.addEventListener("click", showReview);

elements.backBtn.addEventListener("click", () => showScreen("results"));

// =============================================
// INIT — log on load
// =============================================
console.log(
  "%c🧠 Quiz App Loaded",
  "color: #6366f1; font-size: 16px; font-weight: bold;",
);
console.log(`%c${QUESTIONS.length} questions ready`, "color: #94a3b8;");
