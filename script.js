// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionSpan = document.getElementById("total-question");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestion = [
  {
    question: "What is the capital of Germany?",
    answers: [
      { text: "Berlin", correct: true },
      { text: "London", correct: false },
      { text: "Paris", correct: false },
      { text: "Instabul", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Earth", correct: false },
    ],
  },
  {
    question: "What is the capital of Nigeria?",
    answers: [
      { text: "Accra", correct: false },
      { text: "Cairo", correct: false },
      { text: "Abuja", correct: true },
      { text: "Lagos", correct: false},
    ],
  },
  {
    question: "What Galaxy is Earth in?",
    answers: [
      { text: "Moon", correct: false },
      { text: "Milky-Way", correct: true },
      { text: "Krypton", correct: false },
      { text: "Stars", correct: false },
    ],
  },
  {
    question: "What is the capital of Russia?",
    answers: [
      { text: "Kampala", correct: false },
      { text: "Krasnodar", correct: false },
      { text: "Moscow", correct: true },
      { text: "Brest", correct: false },
    ],
  },
];

// QUIZ STATE VARS
let currentQuestionIndex = 0;
let score = 0;
let annswerDisabled = false;

totalQuestionSpan.textContent = quizQuestion.length;
maxScoreSpan.textContent = quizQuestion.length;

// event listeners

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  console.log(answersContainer.children);
  // reset vars
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = score;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}

function showQuestion() {
  // reset state
  annswerDisabled = false;

  const currentQuestion = quizQuestion[currentQuestionIndex];

  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  const progressPercent = (currentQuestionIndex / quizQuestion.length) * 100;
  progressBar.style.width = progressPercent + "%";

  questionText.textContent = currentQuestion.question;

  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    button.dataset.correct = answer.correct;

    button.addEventListener("click", selectAnswer);

    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {
if (annswerDisabled) return
answerDisabled = false
const selectedButton = event.target;
const isCorrect = selectedButton.dataset.correct === "true"

Array.from(answersContainer.children).forEach((button) => {
    if(button.dataset.correct === "true") {
        button.classList.add("correct");
    } else if (button === selectedButton)  {
        button.classList.add("incorrect");
    }});

    if(isCorrect) {
        score++;
        scoreSpan.textContent = score
    }

    setTimeout(() => {
        currentQuestionIndex++;

        if(currentQuestionIndex < quizQuestion.length) {
           showQuestion()
         } else {
            showResults()
         }
    },1000)

}

function showResults() {
    quizScreen.classList.remove("active")
    resultScreen.classList.add("active")

    finalScoreSpan.textContent = score
const percentage = (score / quizQuestion.length) * 100
    if(percentage === 100) {
        resultMessage.textContent = "Perfect! You're a genius!";
    } else if(percentage >= 80) {
        resultMessage.textContent = "Great job! You know your stuff!";
    } else if(percentage >= 60) {
        resultMessage.textContent = "Good effort! Keep learning!"
    } else if(percentage >= 40) {
        resultMessage.textContent = "Not bad! Try again to improve"
    } else {
        resultMessage.textContent = "Keep studying! You'll get better!";
    }
}

function restartQuiz() {
  resultScreen.classList.remove("active");

  startQuiz();
}
