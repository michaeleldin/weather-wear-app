import { useState, useCallback } from 'react';
import type { WeatherData } from '../types';
import { getWeatherByCity, getWeatherByCoords } from '../services/weatherService';

export function useWeather() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchByCity = useCallback(async (city: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getWeatherByCity(city);
      setWeather(data);
    } catch (err) {
      if (err instanceof Error && 'response' in err) {
        const axiosErr = err as { response?: { status: number } };
        if (axiosErr.response?.status === 404) {
          setError('העיר לא נמצאה. נסו שם אחר.');
        } else {
          setError('שגיאה בשליפת נתוני מזג אוויר. נסו שוב.');
        }
      } else {
        setError('שגיאה בלתי צפויה. נסו שוב.');
      }
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchByLocation = useCallback(async () => {
    setLoading(true);
    setError(null);
    if (!navigator.geolocation) {
      setError('הדפדפן שלך לא תומך באיתור מיקום.');
      setLoading(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const data = await getWeatherByCoords(
            position.coords.latitude,
            position.coords.longitude
          );
          setWeather(data);
        } catch {
          setError('שגיאה בשליפת נתוני מזג אוויר. נסו שוב.');
          setWeather(null);
        } finally {
          setLoading(false);
        }
      },
      (geoError) => {
        switch (geoError.code) {
          case geoError.PERMISSION_DENIED:
            setError('הגישה למיקום נדחתה. אנא אפשרו גישה למיקום בהגדרות הדפדפן.');
            break;
          case geoError.POSITION_UNAVAILABLE:
            setError('מידע המיקום אינו זמין כעת.');
            break;
          case geoError.TIMEOUT:
            setError('הזמן לאיתור המיקום פג. נסו שוב.');
            break;
          default:
            setError('שגיאה באיתור המיקום.');
        }
        setLoading(false);
      },
      { timeout: 10000, enableHighAccuracy: false }
    );
  }, []);

  return { weather, loading, error, fetchByCity, fetchByLocation };
}
