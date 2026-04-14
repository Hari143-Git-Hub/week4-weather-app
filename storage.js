function saveLastCity(city){

localStorage.setItem("lastCity", city);

}


function getLastCity(){

return localStorage.getItem("lastCity");

}


function saveFavoriteCity(city){

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

if(!favorites.includes(city)){
favorites.push(city);
}

localStorage.setItem("favorites", JSON.stringify(favorites));

}