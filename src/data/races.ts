import { Lang } from "@/context/LanguageContext";

export type RaceStatusKey = "live" | "weekend" | "upcoming";
export type ProvinceKey = "jaffna" | "kilinochchi" | "mullaitivu" | "mannar";

export interface LocalizedText {
  ta: string;
  si: string;
  en: string;
}

export interface RaceEvent {
  id: string;
  title: LocalizedText;
  district: LocalizedText;
  provinceKey: ProvinceKey;
  trackName: LocalizedText;
  dateLabel: LocalizedText;
  timeLabel: string;
  distance: LocalizedText;
  raceClass: LocalizedText;
  entriesCount: number;
  statusKey: RaceStatusKey;
  organizer: LocalizedText;
}

export interface RegionalCircuit {
  id: ProvinceKey;
  region: LocalizedText;
  districts: LocalizedText;
  activeTracks: number;
  registeredClubs: number;
  seasonNote: LocalizedText;
  famousTrack: LocalizedText;
  featured?: boolean;
}

export interface BullListingPreview {
  id: string;
  name: LocalizedText;
  breed: LocalizedText;
  age: LocalizedText;
  district: LocalizedText;
  trackClass: LocalizedText;
  record: LocalizedText;
  estimatedRange: string;
  image: string;
}

export const PROVINCE_LABELS: Record<ProvinceKey, LocalizedText> = {
  jaffna: {
    ta: "யாழ்ப்பாணம்",
    si: "යාපනය",
    en: "Jaffna",
  },
  kilinochchi: {
    ta: "கிளிநொச்சி",
    si: "කිලිනොච්චි",
    en: "Kilinochchi / Vanni",
  },
  mullaitivu: {
    ta: "முல்லைத்தீவு",
    si: "මුලතිව්",
    en: "Mullaitivu",
  },
  mannar: {
    ta: "மன்னார்",
    si: "මන්නාරම",
    en: "Mannar",
  },
};

export const STATUS_LABELS: Record<RaceStatusKey, LocalizedText> = {
  live: {
    ta: "நேரடி",
    si: "සජීවී",
    en: "Live Today",
  },
  weekend: {
    ta: "வார இறுதி",
    si: "සති අන්තය",
    en: "This Weekend",
  },
  upcoming: {
    ta: "அடுத்து",
    si: "ඉදිරියේදී",
    en: "Upcoming",
  },
};

export function pickText(text: LocalizedText, lang: Lang): string {
  return text[lang];
}

export const CURRENT_RACES: RaceEvent[] = [
  {
    id: "jaffna-vaddukoddai-2027",
    title: {
      ta: "வட்டுக்கோட்டை பாரம்பரிய சவாரி",
      si: "වඩ්ඩුකෝට්ටෙයි සවාරි තරඟය",
      en: "Vaddukoddai Traditional Savari",
    },
    district: { ta: "யாழ்ப்பாணம்", si: "යාපනය", en: "Jaffna" },
    provinceKey: "jaffna",
    trackName: {
      ta: "வட்டுக்கோட்டை – அராலி சவாரி களம்",
      si: "වඩ්ඩුකෝට්ටෙයි – අරාලි පිටිය",
      en: "Vaddukoddai – Araly Track",
    },
    dateLabel: { ta: "இன்று", si: "අද", en: "Today" },
    timeLabel: "07:30 AM – 03:30 PM",
    distance: { ta: "400மீ மணல் களம்", si: "මීටර් 400 වැලි පථය", en: "400m Sand Track" },
    raceClass: {
      ta: "A-பிரிவு & இரட்டை மாட்டு வண்டி",
      si: "A-කාණ්ඩය සහ යුගල කරත්ත",
      en: "A-Class Open & Pair Cart",
    },
    entriesCount: 44,
    statusKey: "live",
    organizer: {
      ta: "வட்டுக்கோட்டை சவாரி சங்கம்",
      si: "වඩ්ඩුකෝට්ටෙයි සවාරි සංගමය",
      en: "Vaddukoddai Savari Association",
    },
  },
  {
    id: "jaffna-neervely-2027",
    title: {
      ta: "நீர்வேலி – மட்டுவில் தைப்பொங்கல் சவாரி",
      si: "නීර්වේලි – මඩ්ඩුවිල් තෛපොංගල් සවාරි",
      en: "Neervely – Madduvil Pongal Savari",
    },
    district: { ta: "யாழ்ப்பாணம்", si: "යාපනය", en: "Jaffna" },
    provinceKey: "jaffna",
    trackName: {
      ta: "நீர்வேலி பொது சவாரி வெளி",
      si: "නීර්වේලි පොදු ධාවන පිටිය",
      en: "Neervely Open Ground",
    },
    dateLabel: { ta: "இன்று", si: "අද", en: "Today" },
    timeLabel: "08:00 AM – 04:00 PM",
    distance: { ta: "350மீ செம்மண் களம்", si: "මීටර් 350 රතු පස් පථය", en: "350m Earth Track" },
    raceClass: {
      ta: "A-பிரிவு & B-பிரிவு",
      si: "A සහ B කාණ්ඩය",
      en: "A-Class & B-Class",
    },
    entriesCount: 38,
    statusKey: "live",
    organizer: {
      ta: "நீர்வேலி சவாரி நலன்புரி சங்கம்",
      si: "නීර්වේලි සවාරි සංගමය",
      en: "Neervely Savari Guild",
    },
  },
  {
    id: "jaffna-mathagal-2027",
    title: {
      ta: "மாதகல் கடற்கரை சவாரி",
      si: "මාතගල් වෙරළබඩ සවාරි",
      en: "Mathagal Coastal Savari",
    },
    district: { ta: "யாழ்ப்பாணம்", si: "යාපනය", en: "Jaffna" },
    provinceKey: "jaffna",
    trackName: {
      ta: "மாதகல் கடற்கரை மணல் களம்",
      si: "මාතගල් වෙරළබඩ වැලි පථය",
      en: "Mathagal Coastal Sand Track",
    },
    dateLabel: { ta: "சனி, ஜன 03", si: "සෙන, ජන 03", en: "Sat, 03 Jan" },
    timeLabel: "08:00 AM – 03:30 PM",
    distance: { ta: "400மீ மணல் களம்", si: "මීටර් 400 වැලි පථය", en: "400m Sand Track" },
    raceClass: {
      ta: "திறந்த பிரிவு",
      si: "විවෘත තරඟය",
      en: "Open Sprint",
    },
    entriesCount: 32,
    statusKey: "weekend",
    organizer: {
      ta: "மாதகல் சவாரி கழகம்",
      si: "මාතගල් සවාරි සමාජය",
      en: "Mathagal Savari Club",
    },
  },
  {
    id: "kilinochchi-kandavalai-2027",
    title: {
      ta: "கண்டாவளை – புளியம்பொக்கணை சவாரி",
      si: "කණ්ඩාවලෙයි – පුලියම්පොක්කනෙයි සවාරි",
      en: "Kandavalai – Puliyampokkanai Savari",
    },
    district: { ta: "கிளிநொச்சி / வன்னி", si: "කිලිනොච්චි / වන්නි", en: "Kilinochchi / Vanni" },
    provinceKey: "kilinochchi",
    trackName: {
      ta: "புளியம்பொக்கணை சவாரி மைதானம்",
      si: "පුලියම්පොක්කනෙයි ධාවන පිටිය",
      en: "Puliyampokkanai Racing Ground",
    },
    dateLabel: { ta: "ஞாயிறு, ஜன 04", si: "ඉරිදා, ජන 04", en: "Sun, 04 Jan" },
    timeLabel: "08:30 AM – 04:30 PM",
    distance: { ta: "300மீ நேரடி களம்", si: "මීටර් 300 ධාවන පථය", en: "300m Straight Track" },
    raceClass: {
      ta: "வன்னி திறந்த பிரிவு",
      si: "වන්නි විවෘත තරඟය",
      en: "Vanni Open",
    },
    entriesCount: 31,
    statusKey: "weekend",
    organizer: {
      ta: "வன்னி சவாரி கழகம்",
      si: "වන්නි සවාරි සමාජය",
      en: "Vanni Savari Club",
    },
  },
  {
    id: "mullaitivu-vattappalai-2027",
    title: {
      ta: "முல்லைத்தீவு வற்றாப்பளை தைப்பொங்கல் சவாரி",
      si: "මුලතිව් වට්ටප්පලෙයි තෛපොංගල් සවාරි",
      en: "Mullaitivu Vattappalai Pongal Savari",
    },
    district: { ta: "முல்லைத்தீவு", si: "මුලතිව්", en: "Mullaitivu" },
    provinceKey: "mullaitivu",
    trackName: {
      ta: "வற்றாப்பளை சவாரி களம், முல்லைத்தீவு",
      si: "වට්ටප්පලෙයි ධාවන පිටිය, මුලතිව්",
      en: "Vattappalai Track, Mullaitivu",
    },
    dateLabel: { ta: "15 ஜன 2027", si: "15 ජන 2027", en: "15 Jan 2027" },
    timeLabel: "08:30 AM – 04:00 PM",
    distance: { ta: "350மீ மண் களம்", si: "මීටර් 350 පස් පථය", en: "350m Earth Track" },
    raceClass: {
      ta: "A-பிரிவு & இளம் காளைகள்",
      si: "A-කාණ්ඩය",
      en: "A-Class & Young Bulls",
    },
    entriesCount: 28,
    statusKey: "upcoming",
    organizer: {
      ta: "முல்லைத்தீவு சவாரி சங்கம்",
      si: "මුලතිව් සවාරි සංගමය",
      en: "Mullaitivu Savari Guild",
    },
  },
  {
    id: "mannar-coastal-2027",
    title: {
      ta: "மன்னார் கடற்கரை சவாரி கிண்ணம்",
      si: "මන්නාරම වෙරළබඩ සවාරි කුසලානය",
      en: "Mannar Coastal Savari Cup",
    },
    district: { ta: "மன்னார்", si: "මන්නාරම", en: "Mannar" },
    provinceKey: "mannar",
    trackName: {
      ta: "மன்னார் கடற்கரை மணல் களம்",
      si: "මන්නාරම වැලි ධාවන පථය",
      en: "Mannar Coastal Sand Track",
    },
    dateLabel: { ta: "ஞாயிறு, ஜன 11", si: "ඉරිදා, ජන 11", en: "Sun, 11 Jan" },
    timeLabel: "08:00 AM – 04:00 PM",
    distance: { ta: "400மீ மணல் களம்", si: "මීටර් 400 වැලි පථය", en: "400m Sand Track" },
    raceClass: {
      ta: "மன்னார் திறந்த பிரிவு",
      si: "මන්නාරම විවෘත තරඟය",
      en: "Mannar Open Sprint",
    },
    entriesCount: 34,
    statusKey: "upcoming",
    organizer: {
      ta: "மன்னார் மாவட்ட சவாரி ஒன்றியம்",
      si: "මන්නාරම දිස්ත්‍රික් සවාරි සංගමය",
      en: "Mannar District Savari Union",
    },
  },
];

export const REGIONAL_CIRCUITS: RegionalCircuit[] = [
  {
    id: "jaffna",
    featured: true,
    region: {
      ta: "யாழ்ப்பாணம்",
      si: "යාපනය",
      en: "Jaffna",
    },
    districts: {
      ta: "வட்டுக்கோட்டை · அராலி · மட்டுவில் · நீர்வேலி · மாதகல்",
      si: "වඩ්ඩුකෝට්ටෙයි · අරාලි · මඩ්ඩුවිල් · නීර්වේලි · මාතගල්",
      en: "Vaddukoddai · Araly · Madduvil · Neervely · Mathagal",
    },
    activeTracks: 5,
    registeredClubs: 22,
    seasonNote: {
      ta: "தைப்பொங்கல் & ஆலயத் திருவிழா",
      si: "තෛපොංගල් සහ උත්සව සමය",
      en: "Thai Pongal & Temple Festivals",
    },
    famousTrack: {
      ta: "வட்டுக்கோட்டை & நீர்வேலி",
      si: "වඩ්ඩුකෝට්ටෙයි සහ නීර්වේලි",
      en: "Vaddukoddai & Neervely",
    },
  },
  {
    id: "kilinochchi",
    region: {
      ta: "கிளிநொச்சி / வன்னி",
      si: "කිලිනොච්චි / වන්නි",
      en: "Kilinochchi / Vanni",
    },
    districts: {
      ta: "கண்டாவளை · புளியம்பொக்கணை",
      si: "කණ්ඩාවලෙයි · පුලියම්පොක්කනෙයි",
      en: "Kandavalai · Puliyampokkanai",
    },
    activeTracks: 2,
    registeredClubs: 12,
    seasonNote: {
      ta: "வன்னி அறுவடை சீசன்",
      si: "වන්නි අස්වනු සමය",
      en: "Vanni Harvest Season",
    },
    famousTrack: {
      ta: "கண்டாவளை & புளியம்பொக்கணை",
      si: "කණ්ඩාවලෙයි සහ පුලියම්පොක්කනෙයි",
      en: "Kandavalai & Puliyampokkanai",
    },
  },
  {
    id: "mullaitivu",
    region: {
      ta: "முல்லைத்தீவு",
      si: "මුලතිව්",
      en: "Mullaitivu",
    },
    districts: {
      ta: "விசுவமடு · வற்றாப்பளை",
      si: "විශ්වමඩු · වට්ටප්පලෙයි",
      en: "Visuvamadu · Vattappalai",
    },
    activeTracks: 2,
    registeredClubs: 9,
    seasonNote: {
      ta: "வற்றாப்பளை திருவிழா",
      si: "වට්ටප්පලෙයි උත්සවය",
      en: "Vattappalai Festival",
    },
    famousTrack: {
      ta: "விசுவமடு & வற்றாப்பளை",
      si: "විශ්වමඩු සහ වට්ටප්පලෙයි",
      en: "Visuvamadu & Vattappalai",
    },
  },
  {
    id: "mannar",
    region: {
      ta: "மன்னார்",
      si: "මන්නාරම",
      en: "Mannar",
    },
    districts: {
      ta: "மன்னார் கடற்கரை & மாவட்ட களங்கள்",
      si: "මන්නාරම වෙරළබඩ ධාවන පථ",
      en: "Mannar Coastal & District Tracks",
    },
    activeTracks: 3,
    registeredClubs: 11,
    seasonNote: {
      ta: "கடற்கரை சவாரி விழாக்கள்",
      si: "වෙරළබඩ උත්සව",
      en: "Coastal Savari Festivals",
    },
    famousTrack: {
      ta: "மன்னார் கடற்கரை களம்",
      si: "මන්නාරම වෙරළ පථය",
      en: "Mannar Coastal Track",
    },
  },
];

export const BULL_MARKET_PREVIEW: BullListingPreview[] = [
  {
    id: "bull-01",
    name: {
      ta: "வட்டுக்கோட்டை வெள்ளை ராஜா",
      si: "වඩ්ඩුකෝට්ටෙයි සුදු රාජා",
      en: "Vaddukoddai Vellai Raja",
    },
    breed: {
      ta: "யாழ்ப்பாண பாரம்பரிய பந்தய இனம் (வெள்ளை)",
      si: "යාපනය පාරම්පරික ධාවන වර්ගය",
      en: "Jaffna Traditional Racing Line (White-Grey)",
    },
    age: { ta: "4 வருடம் 6 மாதம்", si: "අවු. 4 මාස 6", en: "4 Yrs 6 Mos" },
    district: { ta: "வட்டுக்கோட்டை, யாழ்ப்பாணம்", si: "වඩ්ඩුකෝට්ටෙයි, යාපනය", en: "Vaddukoddai, Jaffna" },
    trackClass: {
      ta: "A-பிரிவு தனி வண்டி",
      si: "A-කාණ්ඩය තනි කරත්ත",
      en: "A-Class Single Cart",
    },
    record: {
      ta: "12 போட்டிகளில் 10 வெற்றி · 400மீ: 34.2 விநாடி",
      si: "තරඟ 12න් ජය 10 · 400m: 34.2s",
      en: "10 Wins in 12 Starts · Best 400m: 34.2s",
    },
    estimatedRange: "Rs. 680,000 – 850,000",
    image: "/images/bull-champion.jpg",
  },
  {
    id: "bull-02",
    name: {
      ta: "மன்னார் செங்காளை",
      si: "මන්නාරම රතු ගොනා",
      en: "Mannar Sengkalai",
    },
    breed: {
      ta: "மன்னார் – வன்னி வேக ஓட்ட இனம்",
      si: "මන්නාරම – වන්නි වේගවත් වර්ගය",
      en: "Mannar-Vanni Sprint Line",
    },
    age: { ta: "3 வருடம் 9 மாதம்", si: "අවු. 3 මාස 9", en: "3 Yrs 9 Mos" },
    district: { ta: "மன்னார்", si: "මන්නාරම", en: "Mannar" },
    trackClass: {
      ta: "B-பிரிவு வளரும் வேகக் காளை",
      si: "B-කාණ්ඩය නැගී එන ධාවක",
      en: "B-Class Rising Sprinter",
    },
    record: {
      ta: "7 போட்டிகளில் 5 வெற்றி · சிறந்த தொடக்கம்",
      si: "තරඟ 7න් ජය 5",
      en: "5 Wins in 7 Starts · Strong Starter",
    },
    estimatedRange: "Rs. 490,000 – 640,000",
    image: "/images/race-prep.jpg",
  },
  {
    id: "bull-03",
    name: {
      ta: "நீர்வேலி வீரன்",
      si: "නීර්වේලි වීරන්",
      en: "Neervely Veeran",
    },
    breed: {
      ta: "யாழ்ப்பாண இரட்டை வண்டி சாம்பியன்",
      si: "යාපනය යුගල කරත්ත ශූරයා",
      en: "Jaffna Pair-Cart Champion",
    },
    age: { ta: "5 வருடம் 2 மாதம்", si: "අවු. 5 මාස 2", en: "5 Yrs 2 Mos" },
    district: { ta: "நீர்வேலி, யாழ்ப்பாணம்", si: "නීර්වේලි, යාපනය", en: "Neervely, Jaffna" },
    trackClass: {
      ta: "A-பிரிவு & இரட்டை வண்டி முன்னணி",
      si: "A-කාණ්ඩය සහ යුගල කරත්ත",
      en: "A-Class Veteran & Pair Lead",
    },
    record: {
      ta: "14 வெற்றிகள் · 2025 தைப்பொங்கல் கிண்ணம்",
      si: "ජයග්‍රහණ 14 · 2025 පොංගල් කුසලානය",
      en: "14 Wins · 2025 Thai Pongal Cup Winner",
    },
    estimatedRange: "Rs. 750,000 – 950,000",
    image: "/images/hero-race.jpg",
  },
];
