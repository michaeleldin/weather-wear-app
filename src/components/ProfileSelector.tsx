import type { AgeCategory } from '../types';
import { USER_PROFILES } from '../data/clothingEngine';

interface ProfileSelectorProps {
  selectedProfiles: AgeCategory[];
  onToggleProfile: (profile: AgeCategory) => void;
}

const profileOrder: AgeCategory[] = ['baby', 'child', 'teen', 'adult', 'elderly'];

export default function ProfileSelector({ selectedProfiles, onToggleProfile }: ProfileSelectorProps) {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <h2 className="text-xl font-bold text-gray-700 mb-4 text-center">
        👤 למי לבחור בגדים?
      </h2>
      <p className="text-sm text-gray-500 mb-4 text-center">
        ניתן לבחור מספר פרופילים בו-זמנית
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        {profileOrder.map((key) => {
          const profile = USER_PROFILES[key];
          const isSelected = selectedProfiles.includes(key);
          return (
            <button
              key={key}
              onClick={() => onToggleProfile(key)}
              className={`
                flex flex-col items-center gap-1 px-5 py-4 rounded-2xl border-2 transition-all duration-200
                hover:shadow-md active:scale-95 min-w-[100px]
                ${isSelected
                  ? 'bg-sky-100 border-sky-400 shadow-md ring-2 ring-sky-200'
                  : 'bg-white/80 border-gray-200 hover:border-sky-300'}
              `}
            >
              <span className="text-3xl">{profile.emoji}</span>
              <span className={`font-bold text-sm ${isSelected ? 'text-sky-700' : 'text-gray-600'}`}>
                {profile.label}
              </span>
              <span className="text-xs text-gray-400">{profile.description}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
