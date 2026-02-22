import { useState, useEffect } from 'react';
import type { AgeCategory, ClothingRecommendation } from './types';
import { useWeather } from './hooks/useWeather';
import { getClothingRecommendation } from './data/clothingEngine';
import LocationInput from './components/LocationInput';
import ProfileSelector from './components/ProfileSelector';
import WeatherDisplay from './components/WeatherDisplay';
import ClothingCard from './components/ClothingCard';
import ErrorMessage from './components/ErrorMessage';

function App() {
  const { weather, loading, error, fetchByCity, fetchByLocation } = useWeather();
  const [selectedProfiles, setSelectedProfiles] = useState<AgeCategory[]>(['adult']);
  const [recommendations, setRecommendations] = useState<ClothingRecommendation[]>([]);

  // Recalculate recommendations when weather or profiles change
  useEffect(() => {
    if (weather && selectedProfiles.length > 0) {
      const recs = selectedProfiles.map((profile) =>
        getClothingRecommendation(weather, profile)
      );
      setRecommendations(recs);
    } else {
      setRecommendations([]);
    }
  }, [weather, selectedProfiles]);

  const handleToggleProfile = (profile: AgeCategory) => {
    setSelectedProfiles((prev) => {
      if (prev.includes(profile)) {
        // Don't allow deselecting the last one
        if (prev.length === 1) return prev;
        return prev.filter((p) => p !== profile);
      }
      return [...prev, profile];
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-blue-50 to-indigo-100" dir="rtl">
      {/* Header */}
      <header className="pt-8 pb-4 text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text 
                        bg-gradient-to-l from-sky-600 to-indigo-600 mb-2">
          👕 מה ללבוש היום?
        </h1>
        <p className="text-gray-500 text-lg">יועץ לבוש חכם לפי מזג האוויר</p>
      </header>

      <main className="max-w-4xl mx-auto px-4 pb-16 space-y-8">
        {/* Step 1: Location */}
        <section>
          <LocationInput
            onSearchCity={fetchByCity}
            onUseMyLocation={fetchByLocation}
            loading={loading}
          />
        </section>

        {/* Error */}
        {error && (
          <ErrorMessage message={error} />
        )}

        {/* Loading */}
        {loading && (
          <div className="text-center py-8">
            <div className="inline-block animate-bounce text-5xl mb-3">🌤️</div>
            <p className="text-gray-500 text-lg">בודק את מזג האוויר...</p>
          </div>
        )}

        {/* Weather result */}
        {weather && !loading && (
          <>
            {/* Step 2: Weather display */}
            <section className="animate-fade-in">
              <WeatherDisplay weather={weather} />
            </section>

            {/* Step 3: Profile Selection */}
            <section className="animate-fade-in">
              <ProfileSelector
                selectedProfiles={selectedProfiles}
                onToggleProfile={handleToggleProfile}
              />
            </section>

            {/* Step 4: Recommendations */}
            {recommendations.length > 0 && (
              <section className="space-y-6 animate-fade-in">
                <h2 className="text-2xl font-bold text-gray-700 text-center">
                  🧥 ההמלצות שלנו
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {recommendations.map((rec) => (
                    <ClothingCard key={rec.profile.ageCategory} recommendation={rec} />
                  ))}
                </div>
              </section>
            )}
          </>
        )}

        {/* Empty state */}
        {!weather && !loading && !error && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🌍</div>
            <p className="text-gray-400 text-xl">הזינו מיקום כדי לקבל המלצת לבוש</p>
            <p className="text-gray-300 text-sm mt-2">או לחצו על 📍 לשימוש במיקום הנוכחי</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-400 text-sm border-t border-gray-200/50">
        <p>נבנה עם ❤️ | נתוני מזג אוויר מ-OpenWeatherMap</p>
      </footer>
    </div>
  );
}

export default App;
