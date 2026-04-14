function displayWeather(data){

const container=document.getElementById("weatherContainer");

const weatherType=data.weather[0].main.toLowerCase();

const iconPath=`assets/icons/${weatherType}.png`;

container.innerHTML=`

<div class="weatherCard bg-white/20 backdrop-blur-lg p-6 rounded-2xl shadow-xl text-white text-center border border-white/30">

<h2 class="text-2xl font-semibold">${data.name}</h2>

<img src="${iconPath}" class="mx-auto w-20 my-3 animate-bounce">

<p class="text-lg">${data.weather[0].main}</p>

<p class="text-5xl font-bold my-2">${data.main.temp}°</p>

<p>Humidity: ${data.main.humidity}%</p>

<p>Wind: ${data.wind.speed} m/s</p>

</div>

`;

}



function displayForecast(data){

const container=document.getElementById("forecastContainer");

let html="";

const dailyData=data.list.filter(item=>
item.dt_txt.includes("12:00:00")
);

dailyData.slice(0,5).forEach(day=>{

const date=new Date(day.dt_txt);

const weatherType=day.weather[0].main.toLowerCase();

const iconPath=`assets/icons/${weatherType}.png`;

html+=`

<div class="weatherCard bg-white/20 backdrop-blur-lg p-4 rounded-xl text-white text-center border border-white/30 hover:scale-105 transition">

<p class="text-sm">${date.toDateString()}</p>

<img src="${iconPath}" class="mx-auto w-12 my-2">

<p class="text-xl font-semibold">${day.main.temp}°</p>

<p>${day.weather[0].main}</p>

</div>

`;

});

container.innerHTML=html;

}



function showError(message){

const errorDiv=document.getElementById("error");

errorDiv.textContent=message;

errorDiv.classList.remove("hidden");

}



function showLoading(){

document.getElementById("loading").classList.remove("hidden");

}



function hideLoading(){

document.getElementById("loading").classList.add("hidden");

}