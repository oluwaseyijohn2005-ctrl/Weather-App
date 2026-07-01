const searchBtn = document.getElementById('search-btn');
const cityInput = document.getElementById('city-input');
const weatherInfo = document.getElementById('weather-info');
const errorMessage = document.getElementById('error-message');

searchBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (city) {
    getCoordinates(city);
  }
});

// Step 1: Convert City Name to Lat/Lon Coordinates
async function getCoordinates(city) {
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`;
  
  try {
    const response = await fetch(geoUrl);
    const data = await response.json();
    
    if (!data.results || data.results.length === 0) {
      showError();
      return;
    }
    
    const { latitude, longitude, name, country } = data.results[0];
    fetchWeather(latitude, longitude, `${name}, ${country}`);
  } catch (error) {
    showError();
  }
}

// Step 2: Fetch Weather Data using Coordinates
async function fetchWeather(lat, lon, locationLabel) {
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,is_day,weather_code,wind_speed_10m`;
  
  try {
    const response = await fetch(weatherUrl);
    const data = await response.json();
    displayWeather(data.current, locationLabel);
  } catch (error) {
    showError();
  }
}

// Step 3: Render data to DOM
function displayWeather(currentData, locationLabel) {
  document.getElementById('location-name').innerText = locationLabel;
  document.getElementById('temperature').innerText = `${Math.round(currentData.temperature_2m)}°C`;
  document.getElementById('humidity').innerText = currentData.relative_humidity_2m;
  document.getElementById('wind-speed').innerText = currentData.wind_speed_10m;
  
  // Optional: Quick weather interpretation based on WMO codes
  document.getElementById('description').innerText = currentData.weather_code === 0 ? "Clear Sky" : "Cloudy / Rain";

  weatherInfo.classList.remove('hidden');
  errorMessage.classList.add('hidden');
}

function showError() {
  errorMessage.classList.remove('hidden');
  weatherInfo.classList.add('hidden');
}