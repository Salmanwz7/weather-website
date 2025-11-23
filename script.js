const apiKey = "https://api.open-meteo.com/v1/forecast";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

searchBtn.addEventListener("click", async () => {
  const city = cityInput.value.trim();
  if (city === "") {
    alert("Please enter a city name.");
    return;
  }

  // خطوة 1: نجيب إحداثيات المدينة عبر API مجانية
  const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${city}`;

  const geoResponse = await fetch(geoURL);
  const geoData = await geoResponse.json();

  if (!geoData.results || geoData.results.length === 0) {
    alert("City not found.");
    return;
  }

  const lat = geoData.results[0].latitude;
  const lon = geoData.results[0].longitude;

  // خطوة 2: نجيب حالة الطقس باستخدام الإحداثيات
  const weatherURL = `${apiKey}?latitude=${lat}&longitude=${lon}&current_weather=true`;

  const weatherResponse = await fetch(weatherURL);
  const weatherData = await weatherResponse.json();

  const weather = weatherData.current_weather;

  document.getElementById("cityName").textContent = city;
  document.getElementById("temperature").textContent = `Temperature: ${weather.temperature}°C`;
  document.getElementById("description").textContent = `Wind: ${weather.windspeed} km/h`;
  document.getElementById("humidity").textContent = `Time: ${weather.time}`;

  // أيقونة ثابتة مجرد شكل
  document.getElementById("weatherIcon").src = "https://openweathermap.org/img/wn/01d.png";

  document.getElementById("weatherResult").classList.remove("hidden");
});
