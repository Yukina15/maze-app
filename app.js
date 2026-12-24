const startBtn = document.getElementById("startBtn");
const statusDiv = document.getElementById("status");
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const moon = document.getElementById("moon");
const earth = document.getElementById("earth");

const TEST_TILT = 20;
const R = 10;
const GRAVITY = 0.5;
const FRICTION = 0.98;
const BOUNCE = 0.5;
let tiltX = 0;
let tiltY = 0;
let x = canvas.width / 2;
let y = canvas.height / 2;
let vx = 0;
let vy = 0;

alert("3.1.3");

moon.addEventListener("click", async () => {
    GRAVITY = 0.0833333333333;
});

earth.addEventListener("click", async () => {
    GRAVITY = 0.5;
});

function update() {
    const ax = Math.sin(tiltX * Math.PI / 180) * GRAVITY;
    const ay = Math.sin(tiltY * Math.PI / 180) * GRAVITY;

    vx = (vx + ax) * FRICTION;
    vy = (vy + ay) * FRICTION;

    x = x + vx;
    y = y + vy;

    if (x < R) {x = R; vx = -vx * BOUNCE; }
    if (x > canvas.width - R) {x = canvas.width - R; vx = -vx * BOUNCE; }
    if (y < R) {y = R; vy = -vy * BOUNCE; }
    if (y > canvas.height - R) {y = canvas.height - R; vy = -vy * BOUNCE; }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.arc(x, y, R, 0, Math.PI * 2);
    ctx.fillStyle = "#ff0000"
    ctx.fill();
}

function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
}

function onOrientation(e) {
    if (e.beta === null) return;
    tiltX = e.gamma;
    tiltY = e.beta;
}


startBtn.addEventListener("click", async () => {
    if(typeof DeviceOrientationEvent.requestPermission === "function") {
        const res = await DeviceOrientationEvent.requestPermission();
        if(res !== "granted") {
            statusDiv.textContent ="センサーが使えません（矢印キーで試せます）";
            return;
        }
    }
    window.addEventListener("deviceorientation",onOrientation);
    statusDiv.textContent= "センサー使用中";
});

loop();