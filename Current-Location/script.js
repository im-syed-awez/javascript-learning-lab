/*###########################
 
# Author: Awez Syed
# contact: syedawez9022@gmail.com
# Use this script.js in your index.html to see your location on Console

###########################*/
const button = document.getElementById("getLocation");

async function getdata(lat, lon) {    
    const promise = await fetch(`
        http://api.weatherapi.com/v1/current.json?key=e8fb6677fdb244e487a72107261609&q=${lat},${lon}&aqi=yes`
    );
    return await promise.json();
}

async function gotLocation(position){
        const result = await getdata(
            position.coords.latitude,
            position.coords.longitude
        );
        console.log(result); 
}

function failedToGet(){
    console.log('There was an issue');
}

button.addEventListener("click", async () => {
    navigator.geolocation.getCurrentPosition(gotLocation, failedToGet);
});