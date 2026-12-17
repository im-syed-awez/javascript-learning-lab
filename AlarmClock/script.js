/*###########################
 
# Author: Awez Syed
# contact: syedawez9022@gmail.com

###########################*/
const body = document.querySelector("body");
body.style.background = "#282828";
body.style.color = "khaki";

const button = document.getElementById("set-alarm");
const input = document.getElementById("input-alarm");

let alarmTime = input.value;

function showTime(){
    const currentTime = new Date();
    const time = `${currentTime.getHours().toString().padStart(2, '0')}:${currentTime.getMinutes().toString().padStart(2, '0')}`;
    document.getElementById("time").innerText = time;
    // console.log("Clock:", time, "| Alarm:", alarmTime);
    if (time === alarmTime) {
        alert("Times-up, Get Back to Work!");
        alarmTime = "";   
    }
}
const interval = setInterval(showTime, 1000);

button.addEventListener("click", () => {
    alarmTime = input.value;
    console.log("Alarm Set For:", alarmTime);
});



