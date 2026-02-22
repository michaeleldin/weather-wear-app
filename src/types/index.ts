// ===== Weather Types =====

export interface WeatherData {
  city: string;
  country: string;
  temperature: number;       // °C
  feelsLike: number;         // °C
  humidity: number;          // %
  windSpeed: number;         // km/h
  description: string;       // Hebrew description
  icon: string;              // OWM icon code
  rain: RainLevel;
  uvIndex: number;
  condition: WeatherCondition;
}

export type WeatherCondition =
  | 'clear'
  | 'clouds'
  | 'rain'
  | 'drizzle'
  | 'thunderstorm'
  | 'snow'
  | 'mist'
  | 'fog';

export type RainLevel = 'none' | 'light' | 'moderate' | 'heavy';

export type TemperatureRange =
  | 'freezing'   // < 0°C
  | 'cold'       // 0-10°C
  | 'cool'       // 10-18°C
  | 'mild'       // 18-25°C
  | 'warm'       // 25-32°C
  | 'hot';       // > 32°C

export type WindLevel = 'calm' | 'moderate' | 'strong';
export type UVLevel = 'low' | 'moderate' | 'high' | 'very_high';

// ===== User Profile Types =====

export type AgeCategory = 'baby' | 'child' | 'teen' | 'adult' | 'elderly';

export interface UserProfile {
  ageCategory: AgeCategory;
  label: string;
  emoji: string;
  description: string;
}

// ===== Clothing Types =====

export type ClothingZone = 'head' | 'upper' | 'lower' | 'feet' | 'accessories';

export interface ClothingItem {
  id: string;
  name: string;
  emoji: string;
  zone: ClothingZone;
}

export interface ClothingRecommendation {
  profile: UserProfile;
  items: ClothingItem[];
  tips: string[];
  layerCount: number;
}

// ===== API Response Types =====

export interface OWMCurrentWeatherResponse {
  name: string;
  sys: {
    country: string;
  };
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };
  wind: {
    speed: number; // m/s
  };
  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;
  rain?: {
    '1h'?: number;
    '3h'?: number;
  };
  snow?: {
    '1h'?: number;
    '3h'?: number;
  };
  coord: {
    lat: number;
    lon: number;
  };
}

// ===== App State Types =====

export interface AppState {
  weather: WeatherData | null;
  selectedProfiles: AgeCategory[];
  recommendations: ClothingRecommendation[];
  loading: boolean;
  error: string | null;
}
