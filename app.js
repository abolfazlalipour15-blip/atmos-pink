const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value;
  cityInput.value = null;
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
  fetch(geoUrl)
    .then((respons) => respons.json())
    .then((data) => {
      if (data.results && data.results.length > 0) {
        const latitude = data.results[0].latitude;
        const longitude = data.results[0].longitude;
        document.getElementById("cityName").textContent = data.results[0].name;
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,is_day&timezone=auto`;
        fetch(weatherUrl)
          .then((response) => response.json())
          .then((weatherData) => {
            console.log(weatherData);

            document.getElementById("temperature").textContent =
              weatherData.current.temperature_2m + "°";

            document.getElementById("humidity").textContent =
              weatherData.current.relative_humidity_2m + "%";

            document.getElementById("wind-speed").textContent =
              weatherData.current.wind_speed_10m + " km/h";

            document.getElementById("feels-like").textContent =
              weatherData.current.apparent_temperature + "°";
            document.getElementById("local-time").textContent =
              weatherData.current.time;
               document.getElementById("day-status").textContent =
              weatherData.current.is_day === 1 ? "DAY ☀️" : "NIGHT 🌙";
          })
          .catch((error) => {
            console.log(error);
           
          });
      } else {
        alert("City not found");
      }
    });
});

const url =
  "https://api.open-meteo.com/v1/forecast?latitude=35.6892&longitude=51.3890&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&hourly=temperature_2m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto";

fetch(url)
  .then((response) => response.json())
  .then((data) => {
    document.getElementById("temperature").textContent =
      data.current.temperature_2m;
    document.getElementById("humidity").textContent =
      data.current.relative_humidity_2m + "%";

    document.getElementById("wind-speed").textContent =
      data.current.wind_speed_10m + " km/h";
    document.getElementById("feels-like").textContent =
      data.current.apparent_temperature + "°";
  })
  .catch((error) => {
    console.log(error);
  });
