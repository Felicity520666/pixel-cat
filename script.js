const canvas = document.getElementById("catCanvas")
const ctx = canvas.getContext("2d");
const statusText = document.getElementById("status");
const petBtn = document.getElementById("petBtn");
const feedBtn = document.getElementById("feedBtn");
const soundBtn = document.getElementById("soundBtn");

let soundEnabled = true;
let audioCtx = null;

function playTone(freq, duration, type = "square", delay = 0) {
    if (!soundEnabled) return;
    if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
        audioCtx.resume();
    }

    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + duration);
}

const PIXEL_SIZE = 10; // 16x16 grid, 10 px per cell -> 160x160

// Color palette for the pixel cat
const COLORS = {
    B: "#2b2b2b", // Outline and eyes
    O: "#e89f5a", // Orange fur
    W: "#fff8f0", // White fur
    P: "#f2a6a6", // Pink inner ears / cheeks
    F: "#7ab8d9", // Fish snack
};

// 1. Idle frame (16x16)
const catIdle = [
    "................",
    "..B.B......B.B..",
    "..BOB......BOB..",
    "..BPB.BBBB.BPB..",
    "..BOOBOOOOBOOB..",
    "..BOOOOOOOOOOB..",
    ".BOOBOOBBOOBOOB.",
    ".BOOOOOOOOOOOOB.",
    ".BOOPWWPPWWPOOB.",
    ".BOOOOWWWWOOOOB.",
    "..BBOOOOOOOOBB..",
    "...BOOWWWWOOB...",
    "...BOOWWWWOOB.B.",
    "...BBOOOOOOBBOB.",
    "....BB.BB.BB.B..",
    "................",
];

// 2. Blink frame
const catBlink = [
    "................",
    "..B.B......B.B..",
    "..BOB......BOB..",
    "..BPB.BBBB.BPB..",
    "..BOOBOOOOBOOB..",
    "..BOOOOOOOOOOB..",
    ".BOOBBBBBBBOOB..",
    ".BOOOOOOOOOOOOB.",
    ".BOOPWWPPWWPOOB.",
    ".BOOOOWWWWOOOOB.",
    "..BBOOOOOOOOBB..",
    "...BOOWWWWOOB...",
    "...BOOWWWWOOB.B.",
    "...BBOOOOOOBBOB.",
    "....BB.BB.BB.B..",
    "................",
];

// 3. Happy frame (petted or fed)
const catHappy = [
    "................",
    "..B.B......B.B..",
    "..BOB......BOB..",
    "..BPB.BBBB.BPB..",
    "..BOOBOOOOBOOB..",
    "..BOOOOOOOOOOB..",
    ".BOOBOBOOBOBOOB.",
    ".BOOBOOBBOOBOOB.",
    ".BOOPWWPPWWPOOB.",
    ".BOOOOWWWWOOOOB.",
    "..BBOOOOOOOOBB..",
    "...BOOWWWWOOB.B.",
    "...BOOWWWWOOBOB.",
    "...BBOOOOOOBB...",
    "....BB.BB.BB....",
    "................",
];

// REnder a single sprite frame
function drawSprite(sprite, offsetY = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let row = 0; row < sprite.length; row++) {
        for (let col = 0; col < sprite[row].length; col ++) {
            const key = sprite[row][col];
            if (key === "." || !COLORS[key]) continue;

            ctx.fillStyle = COLORS[key];
            ctx.fillRect(
                col * PIXEL_SIZE,
                row * PIXEL_SIZE + offsetY,
                PIXEL_SIZE,
                PIXEL_SIZE
            );
        }
    }
}

let isHappy = false;

// Automatic blinking loop
function startBlinking() {
    setInterval(() => {
        if (isHappy) return;
        drawSprite(catBlink);
        setTimeout(() => {
            if (!isHappy) drawSprite(catIdle);
        }, 180);
    }, 3200);
}

// Pet interaction
function petCat() {
    isHappy = true;
    statusText.textContent = "Purr... cat is happy!";
    playTone(520, 0.08, "triangle", 0);
    playTone(680, 0.12, "triangle", 0.08);
    drawSprite(catHappy, -6);

    setTimeout(() =>{
        drawSprite(catHappy, 0);
    }, 180);

    setTimeout(() => {
        isHappy = false;
        statusText.textContent = "Cat is idling...";
        drawSprite(catIdle);
    }, 1500);
}

// Feed fish interaction
function feedCat() {
    isHappy = true;
    statusText.textContent = "Nom nom! Tasty fish!";
    playTone(390, 0.07, "square", 0);
    playTone(580, 0.11, "square", 0.08);
    drawSprite(catHappy, -4);

    // Draw a simple pixel fish on the bottom right
    ctx.fillStyle = COLORS.F;
    ctx.fillRect(110, 100, 30, 10);
    ctx.fillREct(130, 90, 10, 10);
    ctx.fillRect(130, 110, 10, 10);

    setTimeout(() => {
        isHappy = false;
        statusText.textContent = "Full and relaxed...";
        drawSprite(catIdle);
    }, 1800);
}

// Event listeners
canvas.addEventListener("click", petCat);
petBtn.addEventListener("click", petCat);
feedBtn.addEventListener("click", feedCat);

soundBtn.addEventListener("click", () => {
    soundEnabled= !soundEnabled;
    soundBtn.textContent = soundEnabled ? "Sound: ON" : "Sound: OFF";
    if (soundEnabled) {
        playTone(440, 0.06, "sine", 0);
    }
});

const meowBtn = document.getElementById("meowBtn");
const musicBtn = document.getElementById("musicBtn");
const meowAudio = new Audio("assets/meow.mp3");
const bgmAudio = new Audio("assets/bgm.mp3");
bgmAudio.loop = true;
bgmAudio.volume = 0.35;

let musicPlaying = false;

function drawCuteSparkles() {
    ctx.fillStyle = "#ff8fa3";
    ctx.fillRect(20, 20, 10, 10);
    ctx.fillRect(10, 30, 10, 10);
    ctx.fillRect(30, 30, 10, 10);
    ctx.fillRect(20, 40, 10, 10);

    ctx.fillStyle = "#ffd166";
    ctx.fillRect(130, 25, 10, 10);
}

function triggerMeow() {
    statusText.textContent = "Meow~!";
    if (typeof playTone === "function") {
        playTone(580, 0.1, "triangle", 0);
        playTone(460, 0.14, "triangle", 0.1);
    }
    meowAudio.currentTime = 0;
    meowAudio.play().catch(() => {});
    drawSprite(catHappy, -4);
    drawCuteSparkles();
    setTimeout(() => {
        statusText.textContent = "Cat is idling...";
        drawSprite(catIdle);
    }, 1000);
}

if(meowBtn) {
    meowBtn.addEventListener("click", triggerMeow);
}

if (musicBtn) {
    musicBtn.addEventListener("click", () => {
        if (!musicPlaying) {
            bgmAudio.play().then(() => {
                musicPlaying = true;
                musicBtn.textContent = "Music: ON";
            }).catch(() => {
                statusText.textContent = "Add assets/bgm.mp3 first!";
            });
        } else {
            bgmAudio.pause();
            musicPlaying = false;
            musicBtn.textContent = "Music: OFF";
        }
    });
}

// Initialize
drawSprite(catIdle);
startBlinking();
