const axios = require('axios');

const cache = new Map();

async function getCoordinates(city) {
  const response = await axios.get('https://geocoding-api.open-meteo.com/v1/search', {
    params: {
      name: city,
      count: 1,
    },
  });

  const result = response.data.results?.[0];
  if (!result) throw new Error(`City "${city}" not found`);

  return { lat: result.latitude, lon: result.longitude };
}

async function getWeather(city) {
  const now = Date.now();

  if (cache.has(city)) {
    const { timestamp, data } = cache.get(city);
    if (now - timestamp < (5 * 60 * 1000)) {
      return data;
    }
  }

  const { lat, lon } = await getCoordinates(city);

  const response = await axios.get('https://api.open-meteo.com/v1/forecast', {
    params: {
      latitude: lat,
      longitude: lon,
      current_weather: true,
    },
  });

  const weatherData = response.data.current_weather;
  if (!weatherData) throw new Error('Failed to fetch weather');

  cache.set(city, { timestamp: now, data: weatherData });

  return weatherData;
}

module.exports = { getWeather };
