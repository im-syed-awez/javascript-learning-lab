/*###########################
 
# Author: Awez Syed
# contact: syedawez9022@gmail.com

###########################*/
// API-calling in JS :

// To get the elements:
const input = document.getElementById("input-city");
const button = document.getElementById("search-button");

const cityName = document.getElementById("city-name");
const cityTime = document.getElementById("city-time");
const cityTemp = document.getElementById("city-temp");
const timeZone = document.getElementById("time-zone");
const cityIcon = document.getElementById("city-icon");


// Because it is an api call, and it is coming from a network and we don't want a promise, so we will use async()

async function getdata(cityName) {    
    // As we know fetch returns a promise we have to use await.
    const promise = await fetch(`
        http://api.weatherapi.com/v1/current.json?key=e8fb6677fdb244e487a72107261609&q=${cityName}&aqi=yes`
    );
    // Because json() also returns a promise we have await it.
    return await promise.json();
}

button.addEventListener("click", async () => {
    const value = input.value;   
    // getdata also returns promise
    // value becomes cityName.
    const result = await getdata(value);

    // To update text element
    cityName.innerText = `${result.location.name} - ${result.location.region}, ${result.location.country}`
    timeZone.innerText = `${result.location.tz_id}`
    cityTime.innerText = `${result.location.localtime}`
    cityTemp.innerText = `${result.current.temp_c}°c`

    // To update img use .src inside it prefix it with 'https:' and .alt.
    cityIcon.src = `https:${result.current.condition.icon}`;
    cityIcon.alt = result.current.condition.text; 
  
});