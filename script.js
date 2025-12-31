const apiKey = "https://api.openweathermap.org/data/3.0/onecall?lat={lat}&lon={lon}&exclude={part}&appid={API key}"; // OpenWeather API key

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const temp = document.getElementById("temp");
const cityName = document.getElementById("cityName");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");

// Search by button click
searchBtn.addEventListener("click", () => {
  getWeather(cityInput.value);
});

// Search by Enter key
cityInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    getWeather(cityInput.value);
  }
});

async function getWeather(city) {
  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  try {
    const url = `https://api.openweathermap.org/data/3.0/onecall?lat={lat}&lon={lon}&exclude={part}&appid={API key}`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === "404") {
      alert("City not found");
      return;
    }

    // Update UI
    temp.innerText = Math.round(data.main.temp) + "°C";
    cityName.innerText = data.name;
    humidity.innerText = data.main.humidity + "%";
    wind.innerText = data.wind.speed + " km/h";

    // Icon logic
    const condition = data.weather[0].main;
    if (condition === "Clouds") {
      weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/414/414825.png";
    } else if (condition === "Rain") {
      weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/4151/4151022.png";
    } else if (condition === "Clear") {
      weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/869/869869.png";
    } else {
      weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/1779/1779940.png";
    }

  } catch (error) {
    alert("Something went wrong");
  }
}
