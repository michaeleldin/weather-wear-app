import type { ClothingRecommendation, ClothingZone } from '../types';
import { ZONE_LABELS } from '../data/clothingEngine';

interface ClothingCardProps {
  recommendation: ClothingRecommendation;
}

const zoneOrder: ClothingZone[] = ['head', 'upper', 'lower', 'feet', 'accessories'];

export default function ClothingCard({ recommendation }: ClothingCardProps) {
  const { profile, items, tips, layerCount } = recommendation;

  const groupedItems = zoneOrder
    .map((zone) => ({
      zone,
      label: ZONE_LABELS[zone],
      items: items.filter((item) => item.zone === zone),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg border border-gray-100
                    overflow-hidden transition-all duration-300 hover:shadow-xl">
      {/* Profile Header */}
      <div className="bg-gradient-to-l from-sky-500 to-indigo-500 text-white px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="text-4xl">{profile.emoji}</span>
          <div>
            <h3 className="text-xl font-bold">{profile.label}</h3>
            <p className="text-white/80 text-sm">{profile.description}</p>
          </div>
          <div className="mr-auto bg-white/20 rounded-full px-3 py-1 text-sm backdrop-blur-sm">
            {layerCount} שכבות עליונות
          </div>
        </div>
      </div>

      {/* Clothing Items by Zone */}
      <div className="p-5 space-y-4">
        {groupedItems.map(({ zone, label, items: zoneItems }) => (
          <div key={zone}>
            <h4 className="text-sm font-bold text-gray-500 mb-2">{label}</h4>
            <div className="flex flex-wrap gap-2">
              {zoneItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-2 bg-sky-50 text-sky-800 px-3 py-2 
                             rounded-xl border border-sky-100 text-sm font-medium
                             transition-all duration-200 hover:bg-sky-100 hover:shadow"
                >
                  <span className="text-lg">{item.emoji}</span>
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Tips */}
      {tips.length > 0 && (
        <div className="border-t border-gray-100 bg-amber-50/80 px-5 py-4">
          <h4 className="text-sm font-bold text-amber-700 mb-2">💡 טיפים</h4>
          <ul className="space-y-1">
            {tips.map((tip, i) => (
              <li key={i} className="text-sm text-amber-800 flex items-start gap-2">
                <span className="text-amber-500 mt-0.5">•</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
