// Default unit
let currentUnit = CONFIG.DEFAULT_UNIT;


// DOM Elements
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const celsiusBtn = document.getElementById("celsiusBtn");
const fahrenheitBtn = document.getElementById("fahrenheitBtn");
const autocompleteList = document.getElementById("autocompleteList");


// Search button
searchBtn.addEventListener("click", searchWeather);


// Press Enter to search
cityInput.addEventListener("keypress", (e) => {
if (e.key === "Enter") {
searchWeather();
}
});


// Celsius button
celsiusBtn.addEventListener("click", () => {

currentUnit = "metric";

if(cityInput.value.trim()){
searchWeather();
}

});


// Fahrenheit button
fahrenheitBtn.addEventListener("click", () => {

currentUnit = "imperial";

if(cityInput.value.trim()){
searchWeather();
}

});




// Main Weather Search Function
async function searchWeather(){

const city = cityInput.value.trim();

if(!city) return;

try{

showLoading();


// Fetch current weather
const weatherData =
await WeatherService.getCurrentWeather(city, currentUnit);

displayWeather(weatherData);


// Fetch forecast
const forecastData =
await WeatherService.getForecast(city, currentUnit);

displayForecast(forecastData);


// Save city
saveLastCity(city);

}catch(error){

showError(error.message);

}

hideLoading();

}




// Load last searched city
window.addEventListener("DOMContentLoaded", () => {

const savedCity = getLastCity();

if(savedCity){

cityInput.value = savedCity;
searchWeather();

}

});




// Autocomplete city search
cityInput.addEventListener("input", async () => {

const query = cityInput.value.trim();

if(query.length < 3){

autocompleteList.innerHTML = "";
return;

}

try{

const url =
`https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${CONFIG.API_KEY}`;

const response = await fetch(url);

const cities = await response.json();

autocompleteList.innerHTML = "";

cities.forEach(city => {

const li = document.createElement("li");

li.textContent = `${city.name}, ${city.country}`;

li.addEventListener("click", () => {

cityInput.value = city.name;
autocompleteList.innerHTML = "";

searchWeather();

});

autocompleteList.appendChild(li);

});

}catch(err){

console.error("Autocomplete error:", err);

}

});