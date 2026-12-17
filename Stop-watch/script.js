/*###########################
 
# Author: Awez Syed
# contact: syedawez9022@gmail.com

###########################*/
const body = document.querySelector("body");
body.style.background = "#282828";
body.style.color = "khaki";

const start = document.getElementById("timer-start");
const Stop = document.getElementById("timer-stop");
const reset = document.getElementById("timer-reset");
const timer = document.getElementById("timer");

let timerInterval = 0;
let seconds = 0;

const updateStopwatch = () => {
    seconds++;
    let hrs = Math.floor(seconds / 3600);
    let min = Math.floor((seconds % 3600)/ 60);
    let sec = seconds % 60;
    timer.innerText = `[ ${hrs.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')} ]`;
    
}


start.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = setInterval(updateStopwatch, 1000);
    console.log("You started the timer");
    
});
Stop.addEventListener("click",  () => {
    clearInterval(timerInterval);
    console.warn("Timer Stopped!");
    
});
reset.addEventListener("click", () => {
    clearInterval(timerInterval);
    seconds = 0;
    timer.innerText = "00:00:00"; 
    console.error("Timer is reset");  
});
