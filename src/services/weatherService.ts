import axios from 'axios';
import type { WeatherData, OWMCurrentWeatherResponse, RainLevel, WeatherCondition } from '../types';

const API_KEY = import.meta.env.VITE_OWM_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

function mapCondition(weatherId: number): WeatherCondition {
  if (weatherId >= 200 && weatherId < 300) return 'thunderstorm';
  if (weatherId >= 300 && weatherId < 400) return 'drizzle';
  if (weatherId >= 500 && weatherId < 600) return 'rain';
  if (weatherId >= 600 && weatherId < 700) return 'snow';
  if (weatherId >= 700 && weatherId < 800) {
    if (weatherId === 741) return 'fog';
    return 'mist';
  }
  if (weatherId === 800) return 'clear';
  return 'clouds';
}

function mapRainLevel(rain1h?: number): RainLevel {
  if (!rain1h || rain1h === 0) return 'none';
  if (rain1h < 2.5) return 'light';
  if (rain1h < 7.5) return 'moderate';
  return 'heavy';
}

const hebrewDescriptions: Record<string, string> = {
  'clear sky': 'שמיים בהירים',
  'few clouds': 'מעט עננים',
  'scattered clouds': 'עננים מפוזרים',
  'broken clouds': 'עננים שבורים',
  'overcast clouds': 'מעונן',
  'shower rain': 'ממטרים',
  'rain': 'גשם',
  'light rain': 'גשם קל',
  'moderate rain': 'גשם בינוני',
  'heavy intensity rain': 'גשם כבד',
  'thunderstorm': 'סופת רעמים',
  'snow': 'שלג',
  'light snow': 'שלג קל',
  'mist': 'אובך',
  'fog': 'ערפל',
  'drizzle': 'טפטוף',
  'light intensity drizzle': 'טפטוף קל',
};

function translateDescription(desc: string): string {
  return hebrewDescriptions[desc.toLowerCase()] || desc;
}

function parseWeatherResponse(data: OWMCurrentWeatherResponse): WeatherData {
  const weather = data.weather[0];
  const rainAmount = data.rain?.['1h'] ?? data.rain?.['3h'] ?? 0;
  const condition = mapCondition(weather.id);

  // Estimate UV index based on condition & time (real UV requires separate API call)
  let estimatedUV = 0;
  if (condition === 'clear') estimatedUV = 6;
  else if (condition === 'clouds') estimatedUV = 3;
  else estimatedUV = 1;

  return {
    city: data.name,
    country: data.sys.country,
    temperature: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    humidity: data.main.humidity,
    windSpeed: Math.round(data.wind.speed * 3.6), // m/s → km/h
    description: translateDescription(weather.description),
    icon: weather.icon,
    rain: condition === 'snow' ? mapRainLevel(data.snow?.['1h']) : mapRainLevel(rainAmount),
    uvIndex: estimatedUV,
    condition,
  };
}

export async function getWeatherByCity(city: string): Promise<WeatherData> {
  if (!API_KEY || API_KEY === 'YOUR_API_KEY_HERE') {
    // Return demo data when no API key is set
    return getDemoWeather(city);
  }
  const response = await axios.get<OWMCurrentWeatherResponse>(`${BASE_URL}/weather`, {
    params: {
      q: city,
      appid: API_KEY,
      units: 'metric',
      lang: 'en',
    },
  });
  return parseWeatherResponse(response.data);
}

export async function getWeatherByCoords(lat: number, lon: number): Promise<WeatherData> {
  if (!API_KEY || API_KEY === 'YOUR_API_KEY_HERE') {
    return getDemoWeather('המיקום שלי');
  }
  const response = await axios.get<OWMCurrentWeatherResponse>(`${BASE_URL}/weather`, {
    params: {
      lat,
      lon,
      appid: API_KEY,
      units: 'metric',
      lang: 'en',
    },
  });
  return parseWeatherResponse(response.data);
}

// Demo data for development without API key
function getDemoWeather(city: string): WeatherData {
  const demos: WeatherData[] = [
    {
      city: city || 'תל אביב',
      country: 'IL',
      temperature: 22,
      feelsLike: 23,
      humidity: 65,
      windSpeed: 12,
      description: 'מעט עננים',
      icon: '02d',
      rain: 'none',
      uvIndex: 5,
      condition: 'clouds',
    },
    {
      city: city || 'ירושלים',
      country: 'IL',
      temperature: 8,
      feelsLike: 5,
      humidity: 80,
      windSpeed: 25,
      description: 'גשם',
      icon: '10d',
      rain: 'moderate',
      uvIndex: 1,
      condition: 'rain',
    },
    {
      city: city || 'אילת',
      country: 'IL',
      temperature: 35,
      feelsLike: 38,
      humidity: 20,
      windSpeed: 8,
      description: 'שמיים בהירים',
      icon: '01d',
      rain: 'none',
      uvIndex: 9,
      condition: 'clear',
    },
  ];
  // Randomly pick a demo scenario
  return demos[Math.floor(Math.random() * demos.length)];
}
