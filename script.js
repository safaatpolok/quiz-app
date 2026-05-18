// Quiz Questions Data - Array of Objects
const quizData = [
  {
    id: 1,
    question: "JavaScript এ variable declare করার জন্য কোনটি ব্যবহার করা হয়?",
    options: ["var", "let", "const", "সবগুলো"],
    correct: 3
  },
  {
    id: 2,
    question: "JavaScript এর কোন data type টি object নয়?",
    options: ["Array", "Function", "Number", "Date"],
    correct: 2
  },
  {
    id: 3,
    question: "== এবং === এর পার্থক্য কী?",
    options: [
      "কোনো পার্থক্য নেই",
      "=== টাইপ চেক করে",
      "== দ্রুত",
      "=== শুধু string এ কাজ করে"
    ],
    correct: 1
  },
  {
    id: 4,
    question: "Array এর শেষে element যোগ করতে কোন method ব্যবহার করা হয়?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    correct: 0
  },
  {
    id: 5,
    question: "কোনটি loop নয়?",
    options: ["for", "while", "foreach", "if"],
    correct: 3
  },
  {
    id: 6,
    question: "DOM এর পূর্ণরূপ কী?",
    options: [
      "Document Object Model",
      "Data Object Model",
      "Digital Object Model",
      "Document Oriented Model"
    ],
    correct: 0
  },
  {
    id: 7,
    question: "Function এ parameter না দিলে এর মান কী হয়?",
    options: ["null", "undefined", "0", "error"],
    correct: 1
  },
  {
    id: 8,
    question: "কোনটি async function নয়?",
    options: ["setTimeout", "setInterval", "console.log", "fetch"],
    correct: 2
  },
  {
    id: 9,
    question: "LocalStorage এ কত MB data রাখা যায়?",
    options: ["1 MB", "5-10 MB", "50 MB", "Unlimited"],
    correct: 1
  },
  {
    id: 10,
    question: "Arrow function এর সিনট্যাক্স কোনটি?",
    options: [
      "function() {}",
      "() => {}",
      "function => {}",
      "=> function {}"
    ],
    correct: 1
  }
];

// State Variables
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;
let timer = 30;
let timerInterval = null;
let userAnswers = []; // Store user's answers

// DOM Elements
const welcomeScreen = document.getElementById('welcomeScreen');
const quizScreen = document.getElementById('quizScreen');
const resultScreen = document.getElementById('resultScreen');
const reviewScreen = document.getElementById('reviewScreen');

const startBtn = document.getElementById('startBtn');
const nextBtn = document.getElementById('nextBtn');
const restartBtn = document.getElementById('restartBtn');
const reviewBtn = document.getElementById('reviewBtn');
const backToResultBtn = document.getElementById('backToResultBtn');

const totalQuestionsEl = document.getElementById('totalQuestions');
const totalQuestionsDisplayEl = document.getElementById('totalQuestionsDisplay');
const currentQuestionEl = document.getElementById('currentQuestion');
const timerEl = document.getElementById('timer');
const currentScoreEl = document.getElementById('currentScore');
const progressFill = document.getElementById('progressFill');

const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');

// Event Listeners
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);
reviewBtn.addEventListener('click', showReview);
backToResultBtn.addEventListener('click', () => {
  reviewScreen.classList.remove('active');
  resultScreen.classList.add('active');
});

// Initialize
totalQuestionsEl.textContent = quizData.length;
totalQuestionsDisplayEl.textContent = quizData.length;

// Start Quiz
function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  selectedAnswer = null;
  userAnswers = [];

  welcomeScreen.classList.remove('active');
  quizScreen.classList.add('active');

  loadQuestion();
  startTimer();
}

// Load Question
function loadQuestion() {
  const currentQuestion = quizData[currentQuestionIndex];

  // Update UI
  currentQuestionEl.textContent = currentQuestionIndex + 1;
  currentScoreEl.textContent = score;
  questionText.textContent = currentQuestion.question;

  // Update progress bar
  const progress = ((currentQuestionIndex + 1) / quizData.length) * 100;
  progressFill.style.width = progress + '%';

  // Clear previous options
  optionsContainer.innerHTML = '';

  // Create option buttons
  currentQuestion.options.forEach((option, index) => {
    const optionBtn = document.createElement('div');
    optionBtn.className = 'option';
    optionBtn.textContent = option;
    optionBtn.addEventListener('click', () => selectOption(index, optionBtn));
    optionsContainer.appendChild(optionBtn);
  });

  // Reset timer
  timer = 30;
  timerEl.textContent = timer;
  selectedAnswer = null;
  nextBtn.disabled = true;
}

// Select Option
function selectOption(index, optionElement) {
  // Remove previous selection
  const allOptions = document.querySelectorAll('.option');
  allOptions.forEach(opt => opt.classList.remove('selected'));

  // Mark as selected
  optionElement.classList.add('selected');
  selectedAnswer = index;
  nextBtn.disabled = false;
}

// Next Question
function nextQuestion() {
  const currentQuestion = quizData[currentQuestionIndex];
  const allOptions = document.querySelectorAll('.option');

  // Disable all options
  allOptions.forEach(opt => opt.classList.add('disabled'));

  // Check answer
  const isCorrect = selectedAnswer === currentQuestion.correct;

  // Store user's answer
  userAnswers.push({
    questionId: currentQuestion.id,
    userAnswer: selectedAnswer,
    correctAnswer: currentQuestion.correct,
    isCorrect: isCorrect
  });

  // Show correct/wrong
  allOptions.forEach((opt, index) => {
    if (index === currentQuestion.correct) {
      opt.classList.add('correct');
    } else if (index === selectedAnswer && !isCorrect) {
      opt.classList.add('wrong');
    }
  });

  // Update score
  if (isCorrect) {
    score++;
    currentScoreEl.textContent = score;
  }

  // Next question or show result
  setTimeout(() => {
    currentQuestionIndex++;

    if (currentQuestionIndex < quizData.length) {
      loadQuestion();
    } else {
      showResult();
    }
  }, 1500);

  nextBtn.disabled = true;
}

// Timer
function startTimer() {
  clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    timer--;
    timerEl.textContent = timer;

    if (timer <= 0) {
      // Time's up - auto select wrong answer
      if (selectedAnswer === null) {
        selectedAnswer = -1; // Wrong answer
      }
      nextQuestion();
    }
  }, 1000);
}

// Show Result
function showResult() {
  clearInterval(timerInterval);

  quizScreen.classList.remove('active');
  resultScreen.classList.add('active');

  // Calculate percentage
  const percentage = Math.round((score / quizData.length) * 100);

  // Update result UI
  document.getElementById('finalScore').textContent = score;
  document.getElementById('percentage').textContent = percentage + '%';
  document.getElementById('correctAnswers').textContent = score;
  document.getElementById('wrongAnswers').textContent = quizData.length - score;

  // Result message and icon based on percentage
  const resultIcon = document.getElementById('resultIcon');
  const resultTitle = document.getElementById('resultTitle');
  const resultMessage = document.getElementById('resultMessage');

  if (percentage >= 80) {
    resultIcon.textContent = '🎉';
    resultTitle.textContent = 'অসাধারণ!';
    resultMessage.textContent = 'আপনি চমৎকার করেছেন! JavaScript এ আপনার দক্ষতা অনেক ভালো।';
  } else if (percentage >= 60) {
    resultIcon.textContent = '👍';
    resultTitle.textContent = 'ভালো করেছেন!';
    resultMessage.textContent = 'আপনি পাস করেছেন! আরো practice করলে আরো ভালো হবে।';
  } else {
    resultIcon.textContent = '😔';
    resultTitle.textContent = 'চেষ্টা চালিয়ে যান!';
    resultMessage.textContent = 'আপনি ফেল করেছেন। আরো পড়াশোনা করুন এবং আবার চেষ্টা করুন।';
  }
}

// Show Review
function showReview() {
  resultScreen.classList.remove('active');
  reviewScreen.classList.add('active');

  const reviewContainer = document.getElementById('reviewContainer');
  reviewContainer.innerHTML = '';

  quizData.forEach((question, qIndex) => {
    const userAnswer = userAnswers.find(ans => ans.questionId === question.id);

    const reviewItem = document.createElement('div');
    reviewItem.className = `review-item ${userAnswer.isCorrect ? 'user-correct' : 'user-wrong'}`;

    let optionsHTML = '';
    question.options.forEach((option, oIndex) => {
      let optionClass = 'review-option';

      if (oIndex === question.correct) {
        optionClass += ' correct-answer';
      }

      if (oIndex === userAnswer.userAnswer && oIndex !== question.correct) {
        optionClass += ' user-selected';
      }

      optionsHTML += `<div class="${optionClass}">${option}</div>`;
    });

    reviewItem.innerHTML = `
            <div class="review-question">
                প্রশ্ন ${qIndex + 1}: ${question.question}
            </div>
            <div class="review-options">
                ${optionsHTML}
            </div>
            <div class="review-status ${userAnswer.isCorrect ? 'correct' : 'wrong'}">
                ${userAnswer.isCorrect ? '✅ সঠিক উত্তর!' : '❌ ভুল উত্তর'}
            </div>
        `;

    reviewContainer.appendChild(reviewItem);
  });
}

// Restart Quiz
function restartQuiz() {
  clearInterval(timerInterval);

  resultScreen.classList.remove('active');
  welcomeScreen.classList.add('active');
}