import type {
  WeatherData,
  AgeCategory,
  UserProfile,
  ClothingItem,
  ClothingRecommendation,
  TemperatureRange,
  WindLevel,
  UVLevel,
} from '../types';

// ===== User Profiles =====

export const USER_PROFILES: Record<AgeCategory, UserProfile> = {
  baby: { ageCategory: 'baby', label: 'תינוקות', emoji: '👶', description: '0-2 שנים' },
  child: { ageCategory: 'child', label: 'ילדים', emoji: '👦', description: '3-12 שנים' },
  teen: { ageCategory: 'teen', label: 'נוער', emoji: '🧑', description: '13-17 שנים' },
  adult: { ageCategory: 'adult', label: 'מבוגרים', emoji: '👨', description: '18-64 שנים' },
  elderly: { ageCategory: 'elderly', label: 'קשישים', emoji: '👴', description: '65+ שנים' },
};

// ===== Clothing Items Database =====

const ITEMS: Record<string, ClothingItem> = {
  // Head
  sunHat:       { id: 'sunHat', name: 'כובע שמש', emoji: '👒', zone: 'head' },
  woolHat:      { id: 'woolHat', name: 'כובע צמר', emoji: '🧶', zone: 'head' },
  beanie:       { id: 'beanie', name: 'כומתה', emoji: '🎩', zone: 'head' },
  babyHat:      { id: 'babyHat', name: 'כובע לתינוק', emoji: '👒', zone: 'head' },
  
  // Upper body
  tankTop:      { id: 'tankTop', name: 'גופייה', emoji: '🎽', zone: 'upper' },
  tShirt:       { id: 'tShirt', name: 'חולצה קצרה', emoji: '👕', zone: 'upper' },
  longSleeve:   { id: 'longSleeve', name: 'חולצה ארוכה', emoji: '👔', zone: 'upper' },
  sweater:      { id: 'sweater', name: 'סוודר', emoji: '🧥', zone: 'upper' },
  hoodie:       { id: 'hoodie', name: 'קפוצ\'ון', emoji: '🧥', zone: 'upper' },
  lightJacket:  { id: 'lightJacket', name: 'מעיל קל', emoji: '🧥', zone: 'upper' },
  winterCoat:   { id: 'winterCoat', name: 'מעיל חורף', emoji: '🧥', zone: 'upper' },
  rainCoat:     { id: 'rainCoat', name: 'מעיל גשם', emoji: '🌧️', zone: 'upper' },
  bodysuit:     { id: 'bodysuit', name: 'בגד גוף', emoji: '👶', zone: 'upper' },
  thermalBase:  { id: 'thermalBase', name: 'שכבת בסיס תרמית', emoji: '🧣', zone: 'upper' },
  fleece:       { id: 'fleece', name: 'פליז', emoji: '🧥', zone: 'upper' },

  // Lower body
  shorts:       { id: 'shorts', name: 'מכנסיים קצרים', emoji: '🩳', zone: 'lower' },
  pants:        { id: 'pants', name: 'מכנסיים ארוכים', emoji: '👖', zone: 'lower' },
  thermalPants: { id: 'thermalPants', name: 'טייץ תרמי', emoji: '👖', zone: 'lower' },
  sweatpants:   { id: 'sweatpants', name: 'מכנסי טרנינג', emoji: '👖', zone: 'lower' },

  // Feet
  sandals:      { id: 'sandals', name: 'סנדלים', emoji: '🩴', zone: 'feet' },
  sneakers:     { id: 'sneakers', name: 'נעלי ספורט', emoji: '👟', zone: 'feet' },
  boots:        { id: 'boots', name: 'מגפיים', emoji: '🥾', zone: 'feet' },
  rainBoots:    { id: 'rainBoots', name: 'מגפי גשם', emoji: '🥾', zone: 'feet' },
  socks:        { id: 'socks', name: 'גרביים', emoji: '🧦', zone: 'feet' },
  thickSocks:   { id: 'thickSocks', name: 'גרביים עבות', emoji: '🧦', zone: 'feet' },
  warmSlippers: { id: 'warmSlippers', name: 'נעליים סגורות ונוחות', emoji: '👞', zone: 'feet' },

  // Accessories
  sunglasses:   { id: 'sunglasses', name: 'משקפי שמש', emoji: '🕶️', zone: 'accessories' },
  umbrella:     { id: 'umbrella', name: 'מטריה', emoji: '☂️', zone: 'accessories' },
  gloves:       { id: 'gloves', name: 'כפפות', emoji: '🧤', zone: 'accessories' },
  scarf:        { id: 'scarf', name: 'צעיף', emoji: '🧣', zone: 'accessories' },
  sunscreen:    { id: 'sunscreen', name: 'קרם הגנה', emoji: '🧴', zone: 'accessories' },
  waterBottle:  { id: 'waterBottle', name: 'בקבוק מים', emoji: '💧', zone: 'accessories' },
  babyBlanket:  { id: 'babyBlanket', name: 'שמיכה לתינוק', emoji: '🧸', zone: 'accessories' },
};

// ===== Helper Functions =====

export function getTemperatureRange(temp: number): TemperatureRange {
  if (temp < 0) return 'freezing';
  if (temp < 10) return 'cold';
  if (temp < 18) return 'cool';
  if (temp < 25) return 'mild';
  if (temp < 32) return 'warm';
  return 'hot';
}

export function getWindLevel(speed: number): WindLevel {
  if (speed < 15) return 'calm';
  if (speed < 30) return 'moderate';
  return 'strong';
}

export function getUVLevel(uv: number): UVLevel {
  if (uv <= 2) return 'low';
  if (uv <= 5) return 'moderate';
  if (uv <= 7) return 'high';
  return 'very_high';
}

export function getTemperatureLabel(range: TemperatureRange): string {
  const labels: Record<TemperatureRange, string> = {
    freezing: 'קפוא',
    cold: 'קר',
    cool: 'קריר',
    mild: 'נעים',
    warm: 'חם',
    hot: 'חם מאוד',
  };
  return labels[range];
}

// ===== Core Recommendation Engine =====

function getBaseClothing(weather: WeatherData): ClothingItem[] {
  const items: ClothingItem[] = [];
  const tempRange = getTemperatureRange(weather.feelsLike);
  const wind = getWindLevel(weather.windSpeed);
  const uv = getUVLevel(weather.uvIndex);

  // === HEAD ===
  if (tempRange === 'freezing' || tempRange === 'cold') {
    items.push(ITEMS.woolHat);
  } else if (uv === 'high' || uv === 'very_high' || tempRange === 'hot') {
    items.push(ITEMS.sunHat);
  }

  // === UPPER BODY ===
  switch (tempRange) {
    case 'freezing':
      items.push(ITEMS.thermalBase, ITEMS.sweater, ITEMS.winterCoat);
      break;
    case 'cold':
      items.push(ITEMS.longSleeve, ITEMS.winterCoat);
      break;
    case 'cool':
      items.push(ITEMS.longSleeve, ITEMS.lightJacket);
      break;
    case 'mild':
      items.push(ITEMS.tShirt);
      if (wind === 'moderate' || wind === 'strong') {
        items.push(ITEMS.lightJacket);
      }
      break;
    case 'warm':
      items.push(ITEMS.tShirt);
      break;
    case 'hot':
      items.push(ITEMS.tankTop);
      break;
  }

  // === RAIN LAYER ===
  if (weather.rain !== 'none') {
    items.push(ITEMS.rainCoat);
  }

  // === LOWER BODY ===
  if (tempRange === 'freezing') {
    items.push(ITEMS.thermalPants, ITEMS.pants);
  } else if (tempRange === 'cold' || tempRange === 'cool') {
    items.push(ITEMS.pants);
  } else if (tempRange === 'mild') {
    items.push(ITEMS.pants);
  } else {
    items.push(ITEMS.shorts);
  }

  // === FEET ===
  if (tempRange === 'freezing' || tempRange === 'cold') {
    items.push(ITEMS.thickSocks, ITEMS.boots);
  } else if (weather.rain !== 'none' && weather.rain !== 'light') {
    items.push(ITEMS.socks, ITEMS.rainBoots);
  } else if (tempRange === 'cool' || tempRange === 'mild') {
    items.push(ITEMS.socks, ITEMS.sneakers);
  } else {
    items.push(ITEMS.sandals);
  }

  // === ACCESSORIES ===
  if (weather.rain !== 'none') {
    items.push(ITEMS.umbrella);
  }
  if (uv === 'high' || uv === 'very_high') {
    items.push(ITEMS.sunglasses, ITEMS.sunscreen);
  } else if (uv === 'moderate' && (tempRange === 'mild' || tempRange === 'warm' || tempRange === 'hot')) {
    items.push(ITEMS.sunglasses);
  }
  if (tempRange === 'freezing') {
    items.push(ITEMS.gloves, ITEMS.scarf);
  } else if (tempRange === 'cold' && wind !== 'calm') {
    items.push(ITEMS.scarf);
  }
  if (tempRange === 'warm' || tempRange === 'hot') {
    items.push(ITEMS.waterBottle);
  }

  return items;
}

// ===== Age-Specific Adjustments =====

function adjustForBaby(items: ClothingItem[], weather: WeatherData): { items: ClothingItem[]; tips: string[] } {
  const tips: string[] = [];
  const tempRange = getTemperatureRange(weather.feelsLike);
  let adjusted = items.filter(i => i.id !== 'tankTop' && i.id !== 'shorts' && i.id !== 'sandals');

  // Babies always need a hat
  if (!adjusted.some(i => i.zone === 'head')) {
    adjusted.push(ITEMS.babyHat);
  }

  // Replace T-shirt with bodysuit for babies
  adjusted = adjusted.map(i => (i.id === 'tShirt' ? ITEMS.bodysuit : i));

  // Always add an extra layer
  if (tempRange === 'mild' || tempRange === 'warm') {
    adjusted.push(ITEMS.lightJacket);
    tips.push('תינוקות מאבדים חום מהר — הוסיפו שכבה נוספת');
  }
  if (tempRange === 'hot') {
    adjusted = adjusted.filter(i => i.id !== 'tankTop');
    adjusted.push(ITEMS.tShirt);
    tips.push('הגנו על עור התינוק מהשמש');
  }

  // Always bring a blanket for cool and below
  if (tempRange === 'freezing' || tempRange === 'cold' || tempRange === 'cool') {
    adjusted.push(ITEMS.babyBlanket);
    tips.push('קחו שמיכה נוספת לעגלה');
  }

  // Add pants if not present
  if (!adjusted.some(i => i.zone === 'lower')) {
    adjusted.push(ITEMS.pants);
  }

  // Covered shoes always
  adjusted = adjusted.filter(i => i.id !== 'sandals');
  if (!adjusted.some(i => i.zone === 'feet')) {
    adjusted.push(ITEMS.socks, ITEMS.sneakers);
  }

  tips.push('ודאו שהתינוק לא חם/קר מדי — בדקו את העורף');

  return { items: adjusted, tips };
}

function adjustForChild(items: ClothingItem[], weather: WeatherData): { items: ClothingItem[]; tips: string[] } {
  const tips: string[] = [];
  const tempRange = getTemperatureRange(weather.feelsLike);
  const adjusted = [...items];

  // Extra layer for cool weather
  if (tempRange === 'cool' && !adjusted.some(i => i.id === 'sweater' || i.id === 'hoodie')) {
    adjusted.push(ITEMS.hoodie);
    tips.push('שימו קפוצ\'ון בתיק — ילדים מתקררים בקלות');
  }

  // Comfortable clothes for movement
  if (tempRange === 'cold' || tempRange === 'cool') {
    tips.push('בחרו בגדים נוחים לתנועה ומשחק');
  }

  // Sun protection
  if (getUVLevel(weather.uvIndex) === 'high' || getUVLevel(weather.uvIndex) === 'very_high') {
    if (!adjusted.some(i => i.id === 'sunscreen')) {
      adjusted.push(ITEMS.sunscreen);
    }
    tips.push('חשוב למרוח קרם הגנה כל שעתיים! ☀️');
  }

  if (weather.rain !== 'none') {
    tips.push('שימו מעיל גשם בתיק בית הספר');
  }

  if (tempRange === 'warm' || tempRange === 'hot') {
    tips.push('ודאו שיש בקבוק מים מלא');
  }

  return { items: adjusted, tips };
}

function adjustForTeen(items: ClothingItem[], weather: WeatherData): { items: ClothingItem[]; tips: string[] } {
  const tips: string[] = [];
  const tempRange = getTemperatureRange(weather.feelsLike);
  const adjusted = [...items];

  if (tempRange === 'cool') {
    // Teens might prefer hoodie over light jacket
    const jacketIdx = adjusted.findIndex(i => i.id === 'lightJacket');
    if (jacketIdx >= 0) {
      adjusted[jacketIdx] = ITEMS.hoodie;
    }
  }

  if (tempRange === 'mild') {
    tips.push('אפשר לקחת סווטשירט למקרה שיתקרר');
  }

  if (weather.rain !== 'none') {
    tips.push('אל תשכחו מטריה! ☂️');
  }

  if (tempRange === 'warm' || tempRange === 'hot') {
    tips.push('שתו הרבה מים לאורך היום 💧');
  }

  return { items: adjusted, tips };
}

function adjustForAdult(items: ClothingItem[], weather: WeatherData): { items: ClothingItem[]; tips: string[] } {
  const tips: string[] = [];
  const tempRange = getTemperatureRange(weather.feelsLike);

  if (weather.rain !== 'none') {
    tips.push('אל תשכחו מטריה! ☂️');
  }

  if (tempRange === 'hot') {
    tips.push('שתו מים באופן קבוע והימנעו מחשיפה ישירה לשמש 🌡️');
  }

  if (getUVLevel(weather.uvIndex) === 'very_high') {
    tips.push('מדד UV גבוה מאוד — הישארו בצל בשעות 10:00-16:00');
  }

  if (tempRange === 'freezing') {
    tips.push('הלבשה שכבות — ניתן להוריד/להוסיף לפי הצורך');
  }

  return { items: [...items], tips };
}

function adjustForElderly(items: ClothingItem[], weather: WeatherData): { items: ClothingItem[]; tips: string[] } {
  const tips: string[] = [];
  const tempRange = getTemperatureRange(weather.feelsLike);
  const adjusted = [...items];

  // Extra warmth layer - elderly are more sensitive to cold
  if (tempRange === 'cool') {
    if (!adjusted.some(i => i.id === 'sweater')) {
      adjusted.push(ITEMS.sweater);
    }
    tips.push('הוסיפו שכבה נוספת — הגוף רגיש יותר לקור');
  }

  if (tempRange === 'cold' || tempRange === 'freezing') {
    if (!adjusted.some(i => i.id === 'thermalBase')) {
      adjusted.push(ITEMS.thermalBase);
    }
    if (!adjusted.some(i => i.id === 'scarf')) {
      adjusted.push(ITEMS.scarf);
    }
    tips.push('הקפידו על שכבות חימום — כולל צעיף וכפפות');
  }

  // Non-slip shoes in rain
  if (weather.rain !== 'none') {
    adjusted.push(ITEMS.umbrella);
    // Replace sandals with proper shoes
    const sandalIdx = adjusted.findIndex(i => i.id === 'sandals');
    if (sandalIdx >= 0) {
      adjusted[sandalIdx] = ITEMS.warmSlippers;
    }
    tips.push('הקפידו על נעליים עם סוליה מונעת החלקה! ⚠️');
  }

  // Comfortable non-slip shoes always
  if (tempRange === 'mild' || tempRange === 'warm') {
    const sandalIdx = adjusted.findIndex(i => i.id === 'sandals');
    if (sandalIdx >= 0) {
      adjusted[sandalIdx] = ITEMS.warmSlippers;
    }
    tips.push('העדיפו נעליים סגורות ונוחות');
  }

  if (tempRange === 'hot') {
    tips.push('הימנעו מיציאה בשעות החמות (10:00-16:00) 🌡️');
    tips.push('שתו מים גם אם אינכם צמאים');
  }

  return { items: adjusted, tips };
}

// ===== Main Recommendation Function =====

export function getClothingRecommendation(
  weather: WeatherData,
  ageCategory: AgeCategory
): ClothingRecommendation {
  const profile = USER_PROFILES[ageCategory];
  const baseItems = getBaseClothing(weather);

  let result: { items: ClothingItem[]; tips: string[] };

  switch (ageCategory) {
    case 'baby':
      result = adjustForBaby(baseItems, weather);
      break;
    case 'child':
      result = adjustForChild(baseItems, weather);
      break;
    case 'teen':
      result = adjustForTeen(baseItems, weather);
      break;
    case 'adult':
      result = adjustForAdult(baseItems, weather);
      break;
    case 'elderly':
      result = adjustForElderly(baseItems, weather);
      break;
  }

  // Deduplicate items
  const uniqueItems = result.items.filter(
    (item, index, self) => self.findIndex(i => i.id === item.id) === index
  );

  // Count layers
  const layerCount = uniqueItems.filter(i => i.zone === 'upper').length;

  return {
    profile,
    items: uniqueItems,
    tips: [...new Set(result.tips)],
    layerCount,
  };
}

// ===== Zone Labels =====

export const ZONE_LABELS: Record<string, string> = {
  head: '🎩 ראש',
  upper: '👕 פלג גוף עליון',
  lower: '👖 פלג גוף תחתון',
  feet: '👟 רגליים',
  accessories: '🎒 אביזרים',
};
