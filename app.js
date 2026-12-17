const startBtn = document.getElementById("startBtn");
const statusDiv = document.getElementById("status");
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

const TEST_TILT = 20;
const R = 10;
const MOVE = 0.2;

let tiltX = 0;
let tiltY = 0;
let x = canvas.width / 2;
let y = canvas.height / 2;

alert("1.0");


function update() {
    x = x + tiltX * MOVE;
    y = y + tiltY * MOVE;

    if (x < R) x = R;
    if (x > canvas.width - R) x = canvas.width - R;
    if (y < R) y = R;
    if (y > canvas.height - R) y = canvas.height - R;
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.arc(x, y, R, 0, Math.PI * 2);
    ctx.fillStyle = "#e11d48"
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
    alert("!");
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