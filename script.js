// Quiz questions
const questions = [
    {
        text: "The sun will rise tomorrow.",
        correct: "certain"
    },
    {
        text: "I will turn 200 years old.",
        correct: "impossible"
    },
    {
        text: "It will rain somewhere in the world tomorrow.",
        correct: "certain"
    },
    {
        text: "I will find a $100 bill on the street today.",
        correct: "possible"
    },
    {
        text: "Water will boil at 100°C at sea level.",
        correct: "certain"
    },
    {
        text: "I will jump over a 10-meter building.",
        correct: "impossible"
    },
    {
        text: "My favorite sports team will win their next game.",
        correct: "possible"
    },
    {
        text: "I will breathe in the next minute.",
        correct: "certain"
    },
    {
        text: "It will snow in the Sahara Desert this summer.",
        correct: "impossible"
    },
    {
        text: "I will have a dream tonight.",
        correct: "possible"
    }
];

// DOM elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const gameOverScreen = document.getElementById('game-over-screen');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const questionText = document.getElementById('question-text');
const questionCount = document.getElementById('question-count');
const scoreElement = document.getElementById('score');
const feedbackMessage = document.getElementById('feedback-message');
const optionButtons = document.querySelectorAll('.option-btn');
const correctSound = document.getElementById('correctSound');
const incorrectSound = document.getElementById('incorrectSound');

// Game state
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;

// Initialize game
function initGame() {
    currentQuestionIndex = 0;
    score = 0;
    showStartScreen();
}

// Show start screen
function showStartScreen() {
    startScreen.classList.remove('hidden');
    quizScreen.classList.add('hidden');
    gameOverScreen.classList.add('hidden');
    resetButtons();
}

// Start the game
function startGame() {
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    loadQuestion();
}

// Load current question
function loadQuestion() {
    resetButtons();
    const currentQuestion = questions[currentQuestionIndex];
    questionText.textContent = currentQuestion.text;
    questionCount.textContent = currentQuestionIndex + 1;
}

// Reset option buttons
function resetButtons() {
    optionButtons.forEach(btn => {
        btn.classList.remove('selected');
        btn.disabled = false;
    });
    selectedAnswer = null;
}

// Handle answer selection
function selectAnswer(choice) {
    if (selectedAnswer) return;
    
    selectedAnswer = choice;
    
    // Highlight selected button
    optionButtons.forEach(btn => {
        if (btn.dataset.choice === choice) {
            btn.classList.add('selected');
        }
    });
    
    // Disable all buttons
    optionButtons.forEach(btn => btn.disabled = true);
    
    // Check answer
    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = choice === currentQuestion.correct;
    
    // Update score
    if (isCorrect) {
        score++;
        correctSound.currentTime = 0;
        correctSound.play().catch(e => console.log("Audio play prevented:", e));
    } else {
        incorrectSound.currentTime = 0;
        incorrectSound.play().catch(e => console.log("Audio play prevented:", e));
    }
    
    // Move to next question or end game
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            loadQuestion();
        } else {
            endGame();
        }
    }, 1500);
}

// End the game
function endGame() {
    quizScreen.classList.add('hidden');
    gameOverScreen.classList.remove('hidden');
    
    // Update score
    scoreElement.textContent = score;
    
    // Provide feedback based on score
    let feedback = '';
    let feedbackClass = '';
    
    if (score >= 9) {
        feedback = "Excellent! You're a likelihood expert!";
        feedbackClass = 'excellent';
    } else if (score >= 7) {
        feedback = "Great job! You understand likelihood well!";
        feedbackClass = 'good';
    } else if (score >= 5) {
        feedback = "Good effort! Review the concepts to improve.";
        feedbackClass = 'practice';
    } else {
        feedback = "Keep practicing! Likelihood concepts take time to master.";
        feedbackClass = 'practice';
    }
    
    feedbackMessage.textContent = feedback;
    feedbackMessage.className = `feedback ${feedbackClass}`;
}

// Event listeners
startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', initGame);

optionButtons.forEach(button => {
    button.addEventListener('click', () => {
        selectAnswer(button.dataset.choice);
    });
});

// Initialize the game
initGame();