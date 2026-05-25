const apikey = "3f27cb49793584e0892ca06fd1eb745a";
// const apiUrl=   fetch("https://api.openweathermap.org/data/2.5/weather?units=metric&q=islamabad");
const searchBox   = document.querySelector(".give");
const searchbtn = document.querySelector(".search");
const weather = document.querySelector(".degree1");
const weatherIcon = document.querySelector(".weather-icon");
async function checkWeather(city){
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?units=metric&q=${city}&appid=${apikey}`
    );
   
   if(response.status==404){
    document.querySelector(".error").style.display =  "block";
     document.querySelector(".degree1").style.display =  "none";
   }
   else{
      const data = await response.json();


console.log(data);

document.querySelector(".city").innerHTML = data.name;
document.querySelector(".temp").innerHTML = Math.round(data.main.temp)+ "C";
document.querySelector(".wind").innerHTML = data.wind.speed + "km/hr";
// document.querySelector("").innerHTML. data.name;
document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
if(data.weather[0].main == "Clouds"){
     weatherIcon.src = "normal.png";
}
else if(data.weather[0].main=="Rain"){
    weatherIcon.src = "rainy.image.jpg";

}
else if(data.weather[0].main =="Clear"){
    weatherIcon.src = "rainysun.png";

}
document.querySelector(".degree1").style.display = "block";
document.querySelector(".error").style.display = "none";
   }



}
searchbtn.addEventListener("click",()=>{
    checkWeather(searchBox.value);
});

