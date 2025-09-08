// This file contains the JavaScript logic for the Bubble Pop game.

const levels = [
    { bubbles: 5, scoreNeeded: 0, time: 30 },
    { bubbles: 10, scoreNeeded: 0, time: 30 },
    { bubbles: 15, scoreNeeded: 0, time: 30 },
    { bubbles: 20, scoreNeeded: 80, time: 30 },
    { bubbles: 25, scoreNeeded: 100, time: 30 },
    { bubbles: 30, scoreNeeded: 120, time: 30 },
    { bubbles: 35, scoreNeeded: 140, time: 30 },
    { bubbles: 40, scoreNeeded: 160, time: 30 },
    { bubbles: 45, scoreNeeded: 180, time: 30 },
    { bubbles: 50, scoreNeeded: 200, time: 30 },
];

let currentLevel = 0;
let score = 0;
let timer;
let bubbles = [];

const gameArea = document.getElementById('game-area');
const progressBar = document.getElementById('progress-bar');
const timerDisplay = document.getElementById('timer');
const scoreDisplay = document.getElementById('score');
const messageDisplay = document.getElementById('message');

function startGame() {
    score = 0;
    bubbles = [];
    createBubbles();
    startTimer();
}

function createBubbles() {
    gameArea.innerHTML = '';
    const { bubbles: bubbleCount } = levels[currentLevel];
    for (let i = 0; i < bubbleCount; i++) {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        bubble.style.backgroundColor = getRandomColor();
        bubble.addEventListener('click', popBubble);
        gameArea.appendChild(bubble);
        bubbles.push(bubble);
    }
}

function popBubble(event) {
    const bubble = event.target;
    bubble.remove();
    score++;
    updateProgress();
    playSound('pop');
    if (score >= levels[currentLevel].scoreNeeded) {
        levelComplete();
    }
}

function updateProgress() {
    const progress = (score / levels[currentLevel].scoreNeeded) * 100;
    progressBar.style.width = progress + '%';
    scoreDisplay.innerText = `Score: ${score}`;
}

function levelComplete() {
    clearInterval(timer);
    messageDisplay.innerText = `رائع! لقد أنهيت المستوى ${currentLevel + 1}`;
    setTimeout(nextLevel, 2000);
}

function nextLevel() {
    currentLevel++;
    if (currentLevel < levels.length) {
        startGame();
    } else {
        endGame();
    }
}

function endGame() {
    messageDisplay.innerText = 'تهانينا! لقد أكملت جميع المستويات!';
}

function startTimer() {
    let timeLeft = levels[currentLevel].time;
    timerDisplay.innerText = `Time: ${timeLeft}`;
    timer = setInterval(() => {
        timeLeft--;
        timerDisplay.innerText = `Time: ${timeLeft}`;
        if (timeLeft <= 0) {
            clearInterval(timer);
            levelComplete();
        }
    }, 1000);
}

function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

function playSound(action) {
    const audio = new Audio(`sounds/${action}.mp3`);
    audio.play();
}

document.getElementById('start-button').addEventListener('click', startGame);