const API_KEY = "1aa3b3a2a30479c44d2b14e77bed9a07";
const BASE_URL =
  "http://api.openweathermap.org/data/2.5/weather?appid=" +
  API_KEY +
  "&units=metric&lang=fr&q=";

function getWeatherData(city, callback) {
  const url = BASE_URL + city;

  fetch(url)
    .then((res) => res.json())
    .then((weatherData) => callback(null, weatherData))
    .catch((error) => callback(error, null));
}

function printWeather(city) {
  getWeatherData(city, (error, weatherData) => {

    if (error) {
      console.error("Erreur :", error);
      return;
    }

    console.log("Description :", weatherData.weather[0].description);
    console.log("Température :", weatherData.main.temp, "°C");
    console.log("Humidité :", weatherData.main.humidity, "%");
  });
}

printWeather("Sousse");
