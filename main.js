document.addEventListener("keyup", processKeyEvent);

const colors = [
    'red', 'pink', 'black', 'orange', 'green', 'lightblue', 'yellow',
    'fuchsia', 'lime', 'cyan', 'gold', 'deepskyblue',
    'indigo', 'crimson', 'darkslategrey', 'midnightblue', 'rebeccapurple', 'thistle', 'honeydew', 'lavender', 'peachpuff', 'mintcream'
];

const letters = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"];


// sound section
const correctSound = new Audio('./sounds/correct.mp3');
const wrongSound = new Audio('./sounds/wrong.mp3');


const display = document.getElementById("display_key");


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
let gameRunning = true;
let gameStartTime = Date.now();
const GAME_DURATION = 15000; // 15 seconds

changeWord();


function changeWord(){
    let x = Math.floor(Math.random() * 26);
    currentLetter =  letters[x];
    display.innerText = currentLetter;


    // Start measuring  reaction time
    letterShownAt = performance.now();
}


function calculatePoints(reactionTime){

    if(reactionTime < 200){
        return 100;
    }

    if(reactionTime < 300){
        return 80;
    }

    if(reactionTime < 400){
        return 60;
    }

    if(reactionTime < 500){
        return 40;
    }

    if(reactionTime < 700){
        return 20;
    }

    return 10;
}

function processKeyEvent(e) {

    if(!gameRunning){
        return;
    }

    totalAttempts++; // for counting total attempts 

    if(e.key == currentLetter){

        // Calac reaction time
        const reactionTime = performance.now() - letterShownAt;

        reactionTimes.push(reactionTime);
        correct++;


        // Add score
        score += calculatePoints(reactionTime);

        document.body.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)]
        
        // right tick sound
        correctSound.currentTime = 0;
        correctSound.play();

        changeWord()
    } else {

        wrong++;

        // Remove 10 points
        score = Math.max(0, score - 10);
        
        document.body.style.backgroundColor = colors[0];

        // wrong beep sound
        wrongSound.currentTime = 0;
        wrongSound.play();
    }
}


// timer 
function checkTimer(){

    const elapsedTime = Date.now() - gameStartTime;

    if(elapsedTime >= GAME_DURATION){
        endGame();

        return;
    }

    requestAnimationFrame(checkTimer);
}


// Start timer
checkTimer();


function endGame(){

    gameRunning = false;

    const accuracy =
        totalAttempts === 0
            ? 0
            : (correct / totalAttempts) * 100;

    const averageReactionTime =
        reactionTimes.length === 0
            ? 0
            : reactionTimes.reduce(
                (sum, time) => sum + time,
                0
            ) / reactionTimes.length;

    console.log("GAME OVER");

    console.log("Score:", score);

    console.log("Correct:", correct);

    console.log("Wrong:", wrong);

    console.log(
        "Accuracy:",
        accuracy.toFixed(1) + "%"
    );

    console.log(
        "Average Reaction:",
        averageReactionTime.toFixed(0) + " ms"
    );
}