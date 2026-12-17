/*###########################
 
# Author: Awez Syed
# contact: syedawez9022@gmail.com
# use this currentLocaion.js to view it on webpage

###########################*/
const body = document.querySelector("body");
body.style.color = "khaki";
body.style.background = "#282828";

const cityName = document.getElementById("city-name");
const cityTime = document.getElementById("city-time");
const cityTemp = document.getElementById("city-temp");
const timeZone = document.getElementById("time-zone");
const cityIcon = document.getElementById("city-icon");

const button = document.getElementById("getLocation");

async function getdata(lat, lon) {    
    const promise = await fetch(`
        http://api.weatherapi.com/v1/current.json?key=e8fb6677fdb244e487a72107261609&q=${lat},${lon}&aqi=yes`
    );
    return await promise.json();
}

async function gotLocation(position){
    try {
        const result = await getdata(
            position.coords.latitude,
            position.coords.longitude
        );
        console.log(result);
        // To get all necessary info about the user.
        
        cityName.innerText = `${result.location.name} - ${result.location.region},
         ${result.location.country}`
        timeZone.innerText = `${result.location.tz_id}`
        cityTime.innerText = `${result.location.localtime}`
        cityTemp.innerText = `${result.current.temp_c}°c`
        cityIcon.src = `https:${result.current.condition.icon}`;
        cityIcon.alt = result.current.condition.text;
    } catch (error) {
        console.log('Error processing Weather data:', error);
        
    }  
}

function failedToGet(){
    console.log('There was an issue');
}


//The getCurrentPosition(successCallBack, errorCallBack) method of the 
//Geolocation interface is used to get the current position of the device.
button.addEventListener("click", async () => {
    navigator.geolocation.getCurrentPosition(gotLocation, failedToGet);
});