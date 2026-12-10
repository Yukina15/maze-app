const startBtn = document.getElementById("startBtn");
const statusDiv = document.getElementById("status");
const gammaDiv = document.getElementById("gamma");
const betaDiv = document.getElementById("beta");

let tiltX = 0;
let tiltY = 0;

alert("1.0");

function onOrientation(e) {
    if (e.beta === null) return;
    tiltX = e.gamma;
    tiltY = e.beta;
    showTilt();
}

function showTilt() {
    gammaDiv.textContent = Math.round(tiltX);
    betaDiv.textContent = Math.round(tiltY);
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
    statusDiv.textContent= "計測中";
})