import { useState, type FormEvent } from 'react';

interface LocationInputProps {
  onSearchCity: (city: string) => void;
  onUseMyLocation: () => void;
  loading: boolean;
}

export default function LocationInput({ onSearchCity, onUseMyLocation, loading }: LocationInputProps) {
  const [city, setCity] = useState(() => {
    return localStorage.getItem('lastCity') || '';
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = city.trim();
    if (trimmed) {
      localStorage.setItem('lastCity', trimmed);
      onSearchCity(trimmed);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="הקלידו שם עיר..."
          className="flex-1 px-4 py-3 rounded-xl border-2 border-sky-200 bg-white/80 backdrop-blur-sm
                     text-lg placeholder:text-gray-400 focus:outline-none focus:border-sky-400
                     focus:ring-2 focus:ring-sky-200 transition-all duration-200"
          disabled={loading}
        />
        <div className="flex gap-2">
          <button
            type="submit"
            disabled={loading || !city.trim()}
            className="px-6 py-3 bg-sky-500 hover:bg-sky-600 text-white font-bold rounded-xl
                       disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200
                       hover:shadow-lg active:scale-95"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                טוען...
              </span>
            ) : '🔍 חפש'}
          </button>
          <button
            type="button"
            onClick={onUseMyLocation}
            disabled={loading}
            className="px-4 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl
                       disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200
                       hover:shadow-lg active:scale-95"
            title="השתמש במיקום שלי"
          >
            📍
          </button>
        </div>
      </form>
    </div>
  );
}
