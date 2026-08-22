
document.addEventListener("keyup", processKeyEvent);


const colors = [
    "red",
    "pink",
    "black",
    "orange",
    "green",
    "lightblue",
    "yellow",
    "fuchsia",
    "lime",
    "cyan",
    "gold",
    "deepskyblue",
    "indigo",
    "crimson",
    "darkslategrey",
    "midnightblue",
    "rebeccapurple",
    "thistle",
    "honeydew",
    "lavender",
    "peachpuff",
    "mintcream"
];



const letters = [
    "a", "b", "c", "d", "e", "f",
    "g", "h", "i", "j", "k", "l",
    "m", "n", "o", "p", "q", "r",
    "s", "t", "u", "v", "w", "x",
    "y", "z"
];

// sounds 
const correctSound = new Audio("./sounds/correct.mp3");
const wrongSound = new Audio("./sounds/wrong.mp3");



const display = document.getElementById("display_key");

const scoreDisplay = document.getElementById("score");
const accuracyDisplay = document.getElementById("accuracy");
const reactionDisplay = document.getElementById("reaction");
const timerDisplay = document.getElementById("timer");



const startScreen = document.getElementById("start_screen");
const gameScreen = document.getElementById("game_screen");
const resultScreen = document.getElementById("result_screen");

const startButton = document.getElementById("start_button");
const restartButton = document.getElementById("restart_button");



const finalScore = document.getElementById("final_score");
const finalAccuracy = document.getElementById("final_accuracy");
const finalReaction = document.getElementById("final_reaction");


// ============================
// GAME VARIABLES
// ============================

let currentLetter = "";


// Game statistics
let score = 0;
let correct = 0;
let wrong = 0;
let totalAttempts = 0;


// Reaction time
let reactionTimes = [];
let letterShownAt = 0;


// Game timer
let gameRunning = false;
let gameStartTime = 0;

const GAME_DURATION = 15000; // 15 seconds


// ============================
// CHANGE LETTER
// ============================

function changeWord() {

    // Generate random letter
    const randomIndex =
        Math.floor(Math.random() * letters.length);

    currentLetter = letters[randomIndex];

    // Display the letter
    display.innerText = currentLetter;

    // Start reaction timer
    letterShownAt = performance.now();
}


// ============================
// score calculator 
// ============================

function calculatePoints(reactionTime) {

    if (reactionTime < 200) {
        return 100;
    }

    if (reactionTime < 300) {
        return 80;
    }

    if (reactionTime < 400) {
        return 60;
    }

    if (reactionTime < 500) {
        return 40;
    }

    if (reactionTime < 700) {
        return 20;
    }

    return 10;
}


// ============================
// UPDATE SCORE
// ============================

function updateScore() {

    scoreDisplay.innerText = score;
}


// ============================
// UPDATE ACCURACY
// ============================

function updateAccuracy() {

    if (totalAttempts === 0) {
        accuracyDisplay.innerText = "0%";
        return;
    }

    const accuracy =
        (correct / totalAttempts) * 100;

    accuracyDisplay.innerText =
        accuracy.toFixed(1) + "%";
}


// ============================
// key input 
// ============================

function processKeyEvent(e) {

    // Ignore keyboard input before the game
    // or after the game ends
    if (!gameRunning) {
        return;
    }


    // Count every key press
    totalAttempts++;


    // Convert pressed key to lowercase
    const pressedKey = e.key.toLowerCase();


    // ============================
    // correct key 
    // ============================

    if (pressedKey === currentLetter) {

        // Calculate reaction time
        const reactionTime =
            performance.now() - letterShownAt;


        // Store reaction time
        reactionTimes.push(reactionTime);


        // Increase correct count
        correct++;


        // Calculate score
        score += calculatePoints(reactionTime);

        updateScore();


        // Show latest reaction time
        reactionDisplay.innerText =
            reactionTime.toFixed(0) + " ms";


        // Change background color
        document.body.style.backgroundColor =
            colors[
                Math.floor(
                    Math.random() * colors.length
                )
            ];


        // Correct sound
        correctSound.currentTime = 0;

        correctSound.play().catch(() => {});


        // Show next letter
        changeWord();
    }


    // ============================
    // wrong key 
    // ============================

    else {

        // Increase wrong count
        wrong++;


        // Remove 10 points
        score = Math.max(0, score - 10);

        updateScore();


        // Red background
        document.body.style.backgroundColor =
            "red";


        // Wrong sound
        wrongSound.currentTime = 0;

        wrongSound.play().catch(() => {});
    }


    // Update accuracy
    updateAccuracy();
}


// ============================
// TIMER
// ============================

function checkTimer() {

    // Stop if game already ended
    if (!gameRunning) {
        return;
    }


    // Calculate elapsed time
    const elapsedTime =
        Date.now() - gameStartTime;


    // Calculate remaining time
    const remainingTime =
        GAME_DURATION - elapsedTime;


    // Display timer
    timerDisplay.innerText =
        (
            Math.max(0, remainingTime) / 1000
        ).toFixed(1) + "s";


    // Check if time is over
    if (elapsedTime >= GAME_DURATION) {

        endGame();

        return;
    }


    // Continue checking timer
    requestAnimationFrame(checkTimer);
}


// ============================
// Start game 
// ============================

function startGame() {

    score = 0;
    correct = 0;
    wrong = 0;
    totalAttempts = 0;

    reactionTimes = [];

    currentLetter = "";



    scoreDisplay.innerText = "0";

    accuracyDisplay.innerText = "0%";

    reactionDisplay.innerText = "0 ms";

    timerDisplay.innerText = "15.0s";


    // Reset background
    document.body.style.backgroundColor = "#181818";


    // ============================
    // START GAME
    // ============================

    gameRunning = true;

    gameStartTime = Date.now();




    startScreen.style.display = "none";

    resultScreen.style.display = "none";

    gameScreen.style.display = "block";


    changeWord();


    // ============================
    // Start timer 
    // ============================

    requestAnimationFrame(checkTimer);
}


// ============================
// end game 
// ============================

function endGame() {

    // Stop game
    gameRunning = false;


    // ============================
    // Calc accuracy 
    // ============================

    const accuracy =
        totalAttempts === 0
            ? 0
            : (correct / totalAttempts) * 100;


    // ============================
    // clac acg reaction time 
    // ============================

    const averageReactionTime =
        reactionTimes.length === 0
            ? 0
            : reactionTimes.reduce(
                (sum, time) => sum + time,
                0
            ) / reactionTimes.length;



    scoreDisplay.innerText = score;

    accuracyDisplay.innerText =
        accuracy.toFixed(1) + "%";

    reactionDisplay.innerText =
        averageReactionTime.toFixed(0) + " ms";

    timerDisplay.innerText = "0.0s";


    // ============================
    // UPDATE result 
    // ============================

    finalScore.innerText = score;

    finalAccuracy.innerText =
        accuracy.toFixed(1) + "%";

    finalReaction.innerText =
        averageReactionTime.toFixed(0) + " ms";



    gameScreen.style.display = "none";

    resultScreen.style.display = "block";


}



// Start Game button
startButton.addEventListener(
    "click",
    startGame
);


// Play Again button
restartButton.addEventListener(
    "click",
    startGame
);