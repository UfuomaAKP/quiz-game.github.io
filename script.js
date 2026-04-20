// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");
const resetButton = document.getElementById("reset-btn");

const quizQuestions = [
  {
    question: "How many countries are in Africa?",
    answers: [
      { text: "Fifty-one", correct: false },
      { text: "Fifty-two", correct: false },
      { text: "Fifty-three", correct: false },
      { text: "Fifty-four", correct: true },
    ],
  },

  {
    question: "Which of these countries is not in Africa?",
    answers: [
      { text: "France", correct: true },
      { text: "Togo", correct: false },
      { text: "Kenya", correct: false },
      { text: "Ethopia", correct: false },
    ],
  },

  {
    question: "Africa is a what?",
    answers: [
      { text: "State", correct: false },
      { text: "Capital", correct: false },
      { text: "Continent", correct: true },
      { text: "None of the above", correct: false },
    ],
  },

  {
    question: "Which of these countries is in Africa?",
    answers: [
      { text: "Spain", correct: false },
      { text: "Uganda", correct: true },
      { text: "Saudi Arabia", correct: false },
      { text: "Qatar", correct: false },
    ],
  },

  {
    question: "Select the longest river in Africa?",
    answers: [
      { text: "River Benue", correct: false },
      { text: "River Nile", correct: true },
      { text: "River Niger", correct: false },
      { text: "River Congo", correct: false },
    ],
  },

  {
    question: "Which is the largest continent?",
    answers: [
      { text: "Asia", correct: true },
      { text: "Europe", correct: false },
      { text: "North America", correct: false },
      { text: "Africa", correct: false },
    ],
  },

  {
    question: "One of these is not a country in the United Kingdom",
    answers: [
      { text: "Wales", correct: false },
      { text: "Scotland", correct: false },
      { text: "England", correct: false },
      { text: "Iceland", correct: true },
    ],
  },
];

// QUIZ STATE VARIABLES
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

//event listeners

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);
resetButton.addEventListener("click", resetQuiz);

function startQuiz() {
  //reset vars
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}

function showQuestion() {
  //reset state
  answersDisabled = false;

  const currentQuestion = quizQuestions[currentQuestionIndex];

  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  questionText.textContent = currentQuestion.question;

  //clears the first answers after moving to the next question
  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    //dataset is a property of the button that allows storing of custom data
    button.dataset.correct = answer.correct;

    button.addEventListener("click", selctAnswer);
    answersContainer.appendChild(button);
  });
}

function selctAnswer(Event) {
  if (answersDisabled) return;

  answersDisabled = true;

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;

    //check if there are more questions or id the quiz is over
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;

  const percentage = (score / quizQuestions.length) * 100;

  if (percentage === 100) {
    resultMessage.textContent = "Congratulations! You got a perfect score!";
  } else if (percentage >= 80) {
    resultMessage.textContent = "Great Job!";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Well done! Keep Learning";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Not bad! Try again to improve!";
  } else {
    resultMessage.textContent = "Try again for a better score";
  }
}

function restartQuiz() {
  resultScreen.classList.remove("active");

  startQuiz();
}

function resetQuiz() {
  //reset vars
  currentQuestionIndex = 0;
  score = 0;
  answersDisabled = false;

  scoreSpan.textContent = 0;
  progressBar.style.width = "0%";
  answersContainer.innerHTML = "";

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");
}
