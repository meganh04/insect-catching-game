const screens = document.querySelectorAll('.screen');
const chooseInsectBtns = document.querySelectorAll('.choose-insect-btn');
const startBtn = document.getElementById('start-btn');
const gameContainer = document.getElementById('game-container');
const timeEl = document.getElementById('time');
const scoreEl = document.getElementById('score');
const message = document.getElementById('message');

let seconds = 0;
let score = 0;
let selectedInsect = {};
let timerInterval;
let gameOver = false;

startBtn.addEventListener('click', () => screens[0].classList.add('up'));

chooseInsectBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const img = btn.querySelector('img');
        const src = img.getAttribute('src');
        const alt = img.getAttribute('alt');
        selectedInsect = { src, alt };
        screens[1].classList.add('up');
        setTimeout(createInsect, 1000);
        startGame();
    });
});

function startGame() {
    timerInterval = setInterval(increaseTime, 1000);
}

function increaseTime() {
    if (gameOver) return; // Stop updating time if game is over

    // Update the timer display
    let m = Math.floor(seconds / 60);
    let s = seconds % 60;
    m = m < 10 ? `0${m}` : m;
    s = s < 10 ? `0${s}` : s;
    timeEl.innerHTML = `Time: ${m}:${s}`;

    // Change the message at exactly 10 seconds
    if (seconds === 10) {
        // Fade out the old message
        message.classList.add('fade-out');

        // After fade-out, replace text and fade back in
        setTimeout(() => {
            message.innerText = "Are you annoyed yet? You're playing an impossible game!";
            message.classList.remove('fade-out'); // fade in new message
        }, 500); // 500ms matches CSS transition
    }

    seconds++; // Increment after updating display
}

function createInsect() {
    if (gameOver) return; // Prevent creating new insects if game is over

    const insect = document.createElement('div');
    insect.classList.add('insect');
    const { x, y } = getRandomLocation();
    insect.style.top = `${y}px`;
    insect.style.left = `${x}px`;
    insect.innerHTML = `<img src="${selectedInsect.src}" alt="${selectedInsect.alt}" style="transform: rotate(${Math.random() * 360}deg)" />`;

    insect.addEventListener('click', catchInsect);

    gameContainer.appendChild(insect);
}

function getRandomLocation() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const x = Math.random() * (width - 200) + 100;
    const y = Math.random() * (height - 200) + 100;
    return { x, y };
}

function catchInsect() {
    if (gameOver) return; // Prevent clicking after game ends

    increaseScore();
    this.classList.add('caught');
    setTimeout(() => this.remove(), 2000);

    if (score < 20) {
        addInsects();
    }
}

function addInsects() {
    setTimeout(createInsect, 1000);
    setTimeout(createInsect, 1500);
}

function increaseScore() {
    if (gameOver) return; 
    score++;
    scoreEl.innerHTML = `Score: ${score}`;

    if (score >= 20) {
        score = 20; // cap the score
        gameOver = true;               // Stop the game
        clearInterval(timerInterval);  // Stop the timer immediately

        // Freeze the time display
        let m = Math.floor(seconds / 60);
        let s = seconds % 60;
        m = m < 10 ? `0${m}` : m;
        s = s < 10 ? `0${s}` : s;
        timeEl.innerHTML = `Time: ${m}:${s}`;

        // Show the final message
        message.innerText = "Are you annoyed yet? You're playing an impossible game!";
        message.style.opacity = 1;

        // Fill the screen with the selected insect
        fillScreenWithInsects();
    }
}

function fillScreenWithInsects() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    // Estimate how many insects to fill the screen
    const totalInsects = Math.floor((width * height) / (70 * 70));
    let placed = 0;

    function placeNextInsect() {
        if (placed >= totalInsects) return; // Stop when all insects placed

        const insect = document.createElement('div');
        insect.classList.add('insect');
        insect.style.position = 'absolute';
        insect.style.top = `${Math.random() * (height - 50)}px`; // random y
        insect.style.left = `${Math.random() * (width - 50)}px`;  // random x
        insect.innerHTML = `<img src="${selectedInsect.src}" alt="${selectedInsect.alt}" style="transform: rotate(${Math.random() * 360}deg)" />`;
        gameContainer.appendChild(insect);

        placed++;

        // Schedule the next insect quickly
        setTimeout(placeNextInsect, 20); // 20ms delay, adjust for speed
    }

    placeNextInsect();
}
