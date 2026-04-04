const startButton = document.getElementById("start-btn");
const nextButton = document.getElementById("next-btn");

const questionContainerElement = document.getElementById("question-container");
const questionElement = document.getElementById("question");
const answerButtonElement = document.getElementById("answer-buttons");

let shuffledQuestions, currentQuestionIndex;
let quizScore = 0;
let playerName = "";

// START BUTTON
if (startButton) {
  startButton.addEventListener("click", startGame);
}

if (nextButton) {
  nextButton.addEventListener("click", () => {
    currentQuestionIndex++;
    setNextQuestion();
  });
}

// START GAME
function startGame() {
  playerName = prompt("Enter your name:") || "Player";

  startButton.classList.add("hide");

  shuffledQuestions = questions.sort(() => Math.random() - 0.5);
  currentQuestionIndex = 0;
  quizScore = 0;

  questionContainerElement.classList.remove("hide");

  setNextQuestion();
}

// NEXT QUESTION
function setNextQuestion() {
  resetState();
  showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// SHOW QUESTION
function showQuestion(question) {
  questionElement.innerText = question.question;

  question.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerText = answer.text;
    button.classList.add("btn");

    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }

    button.addEventListener("click", selectAnswer);
    answerButtonElement.appendChild(button);
  });
}

// RESET STATE
function resetState() {
  clearStatusClass(document.body);
  nextButton.classList.add("hide");

  while (answerButtonElement.firstChild) {
    answerButtonElement.removeChild(answerButtonElement.firstChild);
  }
}

// SELECT ANSWER
function selectAnswer(e) {
  const selectedButton = e.target;
  const correct = selectedButton.dataset.correct;

  setStatusClass(document.body, correct);

  Array.from(answerButtonElement.children).forEach((button) => {
    setStatusClass(button, button.dataset.correct);
    button.disabled = true; // ⭐ Disable after click
  });

  // SCORE LOGIC
  if (correct) {
    quizScore++;
  }

  // NEXT OR END
  if (shuffledQuestions.length > currentQuestionIndex + 1) {
    nextButton.classList.remove("hide");
  } else {
    showResult();
  }
}

// STATUS CLASS
function setStatusClass(element, correct) {
  clearStatusClass(element);
  if (correct) {
    element.classList.add("correct");
  } else {
    element.classList.add("wrong");
  }
}

function clearStatusClass(element) {
  element.classList.remove("correct");
  element.classList.remove("wrong");
}

// QUESTIONS
const questions = [
  {
    question: "Which one of these is a JavaScript framework?",
    answers: [
      { text: "Python", correct: false },
      { text: "Django", correct: false },
      { text: "React", correct: true },
      { text: "Flask", correct: false },
    ],
  },
  {
    question: "Who is the Prime Minister of India?",
    answers: [
      { text: "Narendra Modi", correct: true },
      { text: "Rahul Gandhi", correct: false },
    ],
  },
  {
    question: "What is 4*3?",
    answers: [
      { text: "6", correct: false },
      { text: "12", correct: true },
    ],
  },
  {
    question: "Which one of these is used for mobile app development?",
    answers: [
      { text: "Flask", correct: false },
      { text: "Flutter", correct: true },
    ],
  },
];

// SHOW RESULT + SAVE SCORE
function showResult() {
  questionContainerElement.classList.add("hide");

  document.getElementById("result-container").classList.remove("hide");

  document.getElementById("final-score").innerText =
    `${quizScore} / ${questions.length}`;

  // ⭐ SAVE NAME + SCORE
  let scores = JSON.parse(localStorage.getItem("scores")) || [];

  scores.push({
    name: playerName,
    score: quizScore
  });

  localStorage.setItem("scores", JSON.stringify(scores));
}

//
// ✅ LEADERBOARD LOGIC (SAFE CHECK)
//
const list = document.getElementById("leaderboard-list");

if (list) {
  let scores = JSON.parse(localStorage.getItem("scores")) || [];

  if (scores.length === 0) {
    list.innerHTML = "<li>No scores yet. Play the quiz!</li>";
  } else {
    scores.sort((a, b) => b.score - a.score);

    scores.slice(0, 5).forEach((entry, index) => {
      const li = document.createElement("li");
      li.innerText = `${index + 1}. ${entry.name} - ${entry.score}`;
      list.appendChild(li);
    });
  }
}