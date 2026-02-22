import type { WeatherData } from '../types';
import { getTemperatureRange, getTemperatureLabel } from '../data/clothingEngine';

interface WeatherDisplayProps {
  weather: WeatherData;
}

function getWeatherBg(condition: string): string {
  switch (condition) {
    case 'clear': return 'from-amber-400 to-orange-400';
    case 'clouds': return 'from-gray-400 to-slate-500';
    case 'rain':
    case 'drizzle': return 'from-blue-500 to-indigo-600';
    case 'thunderstorm': return 'from-gray-700 to-purple-800';
    case 'snow': return 'from-blue-100 to-gray-300';
    case 'mist':
    case 'fog': return 'from-gray-300 to-gray-400';
    default: return 'from-sky-400 to-blue-500';
  }
}

function getWeatherEmoji(condition: string): string {
  switch (condition) {
    case 'clear': return '☀️';
    case 'clouds': return '☁️';
    case 'rain': return '🌧️';
    case 'drizzle': return '🌦️';
    case 'thunderstorm': return '⛈️';
    case 'snow': return '❄️';
    case 'mist': return '🌫️';
    case 'fog': return '🌁';
    default: return '🌤️';
  }
}

export default function WeatherDisplay({ weather }: WeatherDisplayProps) {
  const tempRange = getTemperatureRange(weather.feelsLike);
  const bgGradient = getWeatherBg(weather.condition);

  return (
    <div className={`w-full max-w-lg mx-auto rounded-3xl bg-gradient-to-br ${bgGradient} 
                      text-white p-6 shadow-xl`}>
      {/* City & Country */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold">{weather.city}</h2>
          <p className="text-white/80 text-sm">{weather.country}</p>
        </div>
        <span className="text-5xl">{getWeatherEmoji(weather.condition)}</span>
      </div>

      {/* Temperature */}
      <div className="text-center mb-4">
        <div className="text-6xl font-bold">{weather.temperature}°</div>
        <div className="text-white/80 text-lg mt-1">
          תחושת חום: {weather.feelsLike}° · {getTemperatureLabel(tempRange)}
        </div>
        <div className="text-white/90 text-md mt-1">{weather.description}</div>
      </div>

      {/* Details grid */}
      <div className="grid grid-cols-3 gap-3 mt-4">
        <div className="bg-white/20 rounded-xl p-3 text-center backdrop-blur-sm">
          <div className="text-2xl">💨</div>
          <div className="text-sm text-white/80">רוח</div>
          <div className="font-bold">{weather.windSpeed} קמ״ש</div>
        </div>
        <div className="bg-white/20 rounded-xl p-3 text-center backdrop-blur-sm">
          <div className="text-2xl">💧</div>
          <div className="text-sm text-white/80">לחות</div>
          <div className="font-bold">{weather.humidity}%</div>
        </div>
        <div className="bg-white/20 rounded-xl p-3 text-center backdrop-blur-sm">
          <div className="text-2xl">☀️</div>
          <div className="text-sm text-white/80">UV</div>
          <div className="font-bold">{weather.uvIndex}</div>
        </div>
      </div>
    </div>
  );
}
