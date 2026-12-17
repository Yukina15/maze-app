const startBtn = document.getElementById("startBtn");
const statusDiv = document.getElementById("status");
const gammaDiv = document.getElementById("gamma");
const betaDiv = document.getElementById("beta");
const dirDiv = document.getElementById("dir");

let tiltX = 0;
let tiltY = 0;

alert("1.2");

function onOrientation(e) {
    if (e.beta === null) return;
    tiltX = e.gamma;
    tiltY = e.beta;
    showTilt();
}

function showTilt() {
    gammaDiv.textContent = Math.round(tiltX);
    betaDiv.textContent = Math.round(tiltY);

    if(tiltX > 10){
        dirDiv.textContent = "右に傾いています";
    }else if(tiltX < -10){
        dirDiv.textContent = "左に傾いています";
    }else{
        dirDiv.textContent = "";
    }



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
    statusDiv.textContent= "計測中";
})