import { Lang } from "@/context/LanguageContext";

export type RaceStatusKey = "live" | "weekend" | "upcoming";
export type ProvinceKey = "northern" | "north_western" | "western" | "southern";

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
  northern: {
    ta: "வடக்கு மாகாணம்",
    si: "උතුරු පළාත",
    en: "Northern",
  },
  north_western: {
    ta: "வடமேல் மாகாணம்",
    si: "වයඹ පළාත",
    en: "North Western",
  },
  western: {
    ta: "மேல் மாகாணம்",
    si: "බස්නාහිර පළාත",
    en: "Western",
  },
  southern: {
    ta: "தென் மாகாணம்",
    si: "දකුණු පළාත",
    en: "Southern",
  },
};

export const STATUS_LABELS: Record<RaceStatusKey, LocalizedText> = {
  live: {
    ta: "இன்று நேரடி",
    si: "අද සජීවී",
    en: "Live Today",
  },
  weekend: {
    ta: "இந்த வார இறுதி",
    si: "මෙම සති අන්තයේ",
    en: "This Weekend",
  },
  upcoming: {
    ta: "வரவிருக்கும்",
    si: "ඉදිරියේදී",
    en: "Upcoming",
  },
};

export function pickText(text: LocalizedText, lang: Lang): string {
  return text[lang];
}

export const CURRENT_RACES: RaceEvent[] = [
  {
    id: "jaffna-point-pedro-2026",
    title: {
      ta: "வடமராட்சி பருத்தித்துறை பாரம்பரிய சவாரி",
      si: "වඩමාරච්චි පේදුරුතුඩුව සවාරි තරඟය",
      en: "Vadamarachchi Point Pedro Traditional Savari",
    },
    district: { ta: "யாழ்ப்பாணம்", si: "යාපනය", en: "Jaffna" },
    provinceKey: "northern",
    trackName: {
      ta: "பருத்தித்துறை கடற்கரை மணல் களம்",
      si: "පේදුරුතුඩුව වෙරළබඩ වැලි ධාවන පථය",
      en: "Point Pedro Coastal Sand Track",
    },
    dateLabel: { ta: "இன்று, டிச 30", si: "අද, දෙසැ 30", en: "Today, 30 Dec" },
    timeLabel: "07:30 AM – 03:30 PM",
    distance: { ta: "400மீ மணல் களம்", si: "මීටර් 400 වැලි පථය", en: "400m Sand Track" },
    raceClass: {
      ta: "A-பிரிவு & இரட்டை மாட்டு வண்டி",
      si: "A-කාණ්ඩය සහ යුගල කරත්ත",
      en: "A-Class Open & Pair Cart",
    },
    entriesCount: 46,
    statusKey: "live",
    organizer: {
      ta: "வடமராட்சி மாட்டு வண்டி சவாரி சங்கம்",
      si: "වඩමාරච්චි සවාරි සංගමය",
      en: "Vadamarachchi Savari Racing Guild",
    },
  },
  {
    id: "jaffna-chavakachcheri-2026",
    title: {
      ta: "தென்மராட்சி சாவகச்சேரி தைப்பொங்கல் சவாரி",
      si: "චාවකච්චේරි තෛපොංගල් සවාරි",
      en: "Thenmarachchi Chavakachcheri Pongal Savari",
    },
    district: { ta: "யாழ்ப்பாணம்", si: "යාපනය", en: "Jaffna" },
    provinceKey: "northern",
    trackName: {
      ta: "சாவகச்சேரி சங்கத்தானை வெளி",
      si: "චාවකච්චේරි සංගත්තානෙයි පිටිය",
      en: "Sangaththanai Open Ground, Chavakachcheri",
    },
    dateLabel: { ta: "இன்று, டிச 30", si: "අද, දෙසැ 30", en: "Today, 30 Dec" },
    timeLabel: "08:00 AM – 04:00 PM",
    distance: { ta: "350மீ செம்மண் களம்", si: "මීටර් 350 රතු පස් පථය", en: "350m Earth Track" },
    raceClass: {
      ta: "A-பிரிவு & B-பிரிவு இளம் காளைகள்",
      si: "A සහ B කාණ්ඩය",
      en: "A-Class & B-Class Young Bulls",
    },
    entriesCount: 39,
    statusKey: "live",
    organizer: {
      ta: "தென்மராட்சி சவாரி நலன்புரி சங்கம்",
      si: "තෙන්මාරච්චි සවාරි සංගමය",
      en: "Thenmarachchi Savari Association",
    },
  },
  {
    id: "mannar-pesalai-2027",
    title: {
      ta: "மன்னார் பேசாலை கடற்கரை சவாரி கிண்ணம்",
      si: "මන්නාරම පේසාලෙයි සවාරි කුසලානය",
      en: "Mannar Pesalai Coastal Savari Cup",
    },
    district: { ta: "மன்னார்", si: "මන්නාරම", en: "Mannar" },
    provinceKey: "northern",
    trackName: {
      ta: "பேசாலை – தலைமன்னார் மணல் களம்",
      si: "පේසාලෙයි වැලි ධාවන පථය",
      en: "Pesalai Coastal Sand Plains",
    },
    dateLabel: { ta: "சனி, ஜன 03", si: "සෙන, ජන 03", en: "Sat, 03 Jan" },
    timeLabel: "08:00 AM – 04:00 PM",
    distance: { ta: "400மீ மணல் களம்", si: "මීටර් 400 වැලි පථය", en: "400m Sand Track" },
    raceClass: {
      ta: "மன்னார் திறந்த பிரிவு",
      si: "මන්නාරම විවෘත තරඟය",
      en: "Mannar Open Sprint",
    },
    entriesCount: 34,
    statusKey: "weekend",
    organizer: {
      ta: "மன்னார் மாவட்ட சவாரி ஒன்றியம்",
      si: "මන්නාරම දිස්ත්‍රික් සවාරි සංගමය",
      en: "Mannar District Savari Union",
    },
  },
  {
    id: "kilinochchi-poonakary-2027",
    title: {
      ta: "கிளிநொச்சி – பூநகரி பாரம்பரிய சவாரி",
      si: "කිලිනොච්චි පූනකරි සවාරි තරඟය",
      en: "Kilinochchi Poonakary Heritage Savari",
    },
    district: { ta: "கிளிநொச்சி", si: "කිලිනොච්චිය", en: "Kilinochchi" },
    provinceKey: "northern",
    trackName: {
      ta: "பூநகரி பொது சவாரி மைதானம்",
      si: "පූනකරි පොදු ධාවන පිටිය",
      en: "Poonakary Public Racing Ground",
    },
    dateLabel: { ta: "ஞாயிறு, ஜன 04", si: "ඉරිදා, ජන 04", en: "Sun, 04 Jan" },
    timeLabel: "08:30 AM – 04:30 PM",
    distance: { ta: "300மீ நேரடி களம்", si: "මීටර් 300 ධාවන පථය", en: "300m Straight Track" },
    raceClass: {
      ta: "வன்னி திறந்த பிரிவு & புதிய காளைகள்",
      si: "වන්නි විවෘත සහ ආධුනික",
      en: "Vanni Open & Novice Bulls",
    },
    entriesCount: 31,
    statusKey: "weekend",
    organizer: {
      ta: "கிளிநொச்சி வன்னி சவாரி கழகம்",
      si: "කිලිනොච්චි වන්නි සවාරි සමාජය",
      en: "Kilinochchi Vanni Savari Club",
    },
  },
  {
    id: "vavuniya-nedunkerny-2027",
    title: {
      ta: "வவுனியா நெடுங்கேணி தைத்திருநாள் சவாரி",
      si: "වවුනියාව නෙදුන්කේනි සවාරි",
      en: "Vavuniya Nedunkerny Harvest Savari",
    },
    district: { ta: "வவுனியா", si: "වවුනියාව", en: "Vavuniya" },
    provinceKey: "northern",
    trackName: {
      ta: "நெடுங்கேணி வயல்வெளி சவாரி களம்",
      si: "නෙදුන්කේනි ධාවන පිටිය",
      en: "Nedunkerny Plains Track",
    },
    dateLabel: { ta: "சனி, ஜன 10", si: "සෙන, ජන 10", en: "Sat, 10 Jan" },
    timeLabel: "08:30 AM – 04:00 PM",
    distance: { ta: "300மீ மண் களம்", si: "මීටර් 300 පස් පථය", en: "300m Earth Track" },
    raceClass: {
      ta: "வடக்கு அழைப்புப் பிரிவு",
      si: "උතුරු ආරාධිත තරඟය",
      en: "Northern Invitation Open",
    },
    entriesCount: 28,
    statusKey: "upcoming",
    organizer: {
      ta: "வவுனியா மாவட்ட சவாரி சங்கம்",
      si: "වවුනියාව දිස්ත්‍රික් සවාරි සංගමය",
      en: "Vavuniya District Savari Guild",
    },
  },
  {
    id: "chilaw-mahawewa-2027",
    title: {
      ta: "சிலாபம் மஹாவெவ பாரம்பரிய சவாரி",
      si: "හලාවත මහවැව පාරම්පරික තිරික්කල් තරඟය",
      en: "Chilaw Mahawewa Wayamba Sprint",
    },
    district: { ta: "புத்தளம்", si: "පුත්තලම", en: "Puttalam" },
    provinceKey: "north_western",
    trackName: {
      ta: "மஹாவெவ தென்னந்தோப்பு களம்",
      si: "මහවැව පොල් වත්ත ධාවන පථය",
      en: "Mahawewa Coconut Grove Track",
    },
    dateLabel: { ta: "ஞாயிறு, ஜன 11", si: "ඉරිදා, ජන 11", en: "Sun, 11 Jan" },
    timeLabel: "09:00 AM – 05:00 PM",
    distance: { ta: "400மீ மண் களம்", si: "මීටර් 400 පස් පථය", en: "400m Earth Track" },
    raceClass: {
      ta: "வயம்ப A-பிரிவு சாம்பியன்",
      si: "වයඹ A-කාණ්ඩය",
      en: "Wayamba A-Class Champion",
    },
    entriesCount: 42,
    statusKey: "upcoming",
    organizer: {
      ta: "சிலாபம் சவாரி சங்கம்",
      si: "හලාවත තිරික්කල් සංගමය",
      en: "Chilaw Racing Guild",
    },
  },
  {
    id: "negombo-kochchikade-2027",
    title: {
      ta: "நீர்கொழும்பு கொச்சிக்கடை சவாரி கிண்ணம்",
      si: "මීගමුව කොච්චිකඩේ තිරික්කල් කුසලානය",
      en: "Negombo Kochchikade Coastal Cup",
    },
    district: { ta: "கம்பஹா", si: "ගම්පහ", en: "Gampaha" },
    provinceKey: "western",
    trackName: {
      ta: "கொச்சிக்கடை செம்மணல் களம்",
      si: "කොච්චිකඩේ රතු වැලි පථය",
      en: "Kochchikade Red-Sand Track",
    },
    dateLabel: { ta: "சனி, ஜன 17", si: "සෙන, ජන 17", en: "Sat, 17 Jan" },
    timeLabel: "08:30 AM – 04:30 PM",
    distance: { ta: "300மீ நேரடி களம்", si: "මීටර් 300 ධාවන පථය", en: "300m Straight" },
    raceClass: {
      ta: "மேல் மாகாண திறந்த பிரிவு",
      si: "බස්නාහිර විවෘත තරඟය",
      en: "Western Open & Pair Cart",
    },
    entriesCount: 36,
    statusKey: "upcoming",
    organizer: {
      ta: "நீர்கொழும்பு பாரம்பரிய சவாரி சங்கம்",
      si: "මීගමුව පාරම්පරික කරත්ත සංගමය",
      en: "Negombo Traditional Cart Association",
    },
  },
  {
    id: "matara-weligama-2027",
    title: {
      ta: "மாத்தறை வெலிகம தெற்கு சவாரி விழா",
      si: "මාතර වැලිගම රුහුණු ගොන් රේස් උළෙල",
      en: "Matara Weligama Ruhunu Savari Festival",
    },
    district: { ta: "மாத்தறை", si: "මාතර", en: "Matara" },
    provinceKey: "southern",
    trackName: {
      ta: "வெலிகம உள்நாட்டு களம்",
      si: "වැලිගම ධාවන පිටිය",
      en: "Weligama Inland Track",
    },
    dateLabel: { ta: "ஞாயிறு, ஜன 25", si: "ඉරිදා, ජන 25", en: "Sun, 25 Jan" },
    timeLabel: "09:00 AM – 04:00 PM",
    distance: { ta: "250மீ மண் களம்", si: "මීටර් 250 පස් පථය", en: "250m Earth Track" },
    raceClass: {
      ta: "தெற்கு அழைப்புப் பிரிவு",
      si: "රුහුණු ආරාධිත තරඟය",
      en: "Southern Invitation Open",
    },
    entriesCount: 24,
    statusKey: "upcoming",
    organizer: {
      ta: "ருஹுணு சவாரி சங்கம்",
      si: "රුහුණු උරුම ධාවන සංගමය",
      en: "Ruhunu Heritage Racing Society",
    },
  },
];

export const REGIONAL_CIRCUITS: RegionalCircuit[] = [
  {
    id: "northern",
    featured: true,
    region: {
      ta: "வடக்கு மாகாணம் (முதன்மை)",
      si: "උතුරු පළාත (ප්‍රධාන)",
      en: "Northern Province (Primary)",
    },
    districts: {
      ta: "யாழ்ப்பாணம் · மன்னார் · கிளிநொச்சி · வவுனியா · முல்லைத்தீவு",
      si: "යාපනය · මන්නාරම · කිලිනොච්චිය · වවුනියාව · මුලතිව්",
      en: "Jaffna · Mannar · Kilinochchi · Vavuniya · Mullaitivu",
    },
    activeTracks: 18,
    registeredClubs: 38,
    seasonNote: {
      ta: "முக்கிய காலம்: தைப்பொங்கல் & ஆலயத் திருவிழாக்கள்",
      si: "ප්‍රධාන කාලය: තෛපොංගල් සහ උත්සව සමය",
      en: "Peak: Thai Pongal & Temple Festivals",
    },
    famousTrack: {
      ta: "பருத்தித்துறை & சாவகச்சேரி",
      si: "පේදුරුතුඩුව සහ චාවකච්චේරි",
      en: "Point Pedro & Chavakachcheri",
    },
  },
  {
    id: "north_western",
    region: {
      ta: "வடமேல் (வயம்ப)",
      si: "වයඹ පළාත",
      en: "Wayamba (North Western)",
    },
    districts: {
      ta: "சிலாபம் · வென்னப்புவ · குருநாகல் · புத்தளம்",
      si: "හලාවත · වෙන්නප්පුව · කුරුණෑගල · පුත්තලම",
      en: "Chilaw · Wennappuwa · Kurunegala · Puttalam",
    },
    activeTracks: 12,
    registeredClubs: 26,
    seasonNote: {
      ta: "டிசம்பர் – ஏப்ரல் சீசன்",
      si: "දෙසැම්බර් – අප්‍රේල් සමය",
      en: "Season: Dec – Apr",
    },
    famousTrack: {
      ta: "மஹாவெவ & மாரவில",
      si: "මහවැව සහ මාරවිල",
      en: "Mahawewa & Marawila",
    },
  },
  {
    id: "western",
    region: {
      ta: "மேல் மாகாண கடற்கரை",
      si: "බස්නාහිර වෙරළ තීරය",
      en: "Western Coastal Belt",
    },
    districts: {
      ta: "நீர்கொழும்பு · கொச்சிக்கடை · ஜா-எல",
      si: "මීගමුව · කොච්චිකඩේ · ජා-ඇල",
      en: "Negombo · Kochchikade · Ja-Ela",
    },
    activeTracks: 8,
    registeredClubs: 18,
    seasonNote: {
      ta: "ஆண்டு முழுவதும் திருவிழா சவாரிகள்",
      si: "වසර පුරා උත්සව තරඟ",
      en: "Year-round Festival Meets",
    },
    famousTrack: {
      ta: "கொச்சிக்கடை செம்மணல் களம்",
      si: "කොච්චිකඩේ රතු වැලි පථය",
      en: "Kochchikade Red-Sand Track",
    },
  },
  {
    id: "southern",
    region: {
      ta: "தென் மாகாணம் (ருஹுணு)",
      si: "දකුණු පළාත (රුහුණ)",
      en: "Ruhunu (Southern)",
    },
    districts: {
      ta: "மாத்தறை · வெலிகம · தங்காலை · காலி",
      si: "මාතර · වැලිගම · තංගල්ල · ගාල්ල",
      en: "Matara · Weligama · Tangalle · Galle",
    },
    activeTracks: 5,
    registeredClubs: 11,
    seasonNote: {
      ta: "சித்திரை புத்தாண்டு & கடற்கரை விழாக்கள்",
      si: "අලුත් අවුරුදු සහ වෙරළ උත්සව",
      en: "Avurudu & Coastal Festivals",
    },
    famousTrack: {
      ta: "வெலிகம களம்",
      si: "වැලිගම ධාවන පිටිය",
      en: "Weligama Inland Ground",
    },
  },
];

export const BULL_MARKET_PREVIEW: BullListingPreview[] = [
  {
    id: "bull-01",
    name: {
      ta: "வடமராட்சி வெள்ளை ராஜா",
      si: "වඩමාරච්චි සුදු රාජා",
      en: "Vadamarachchi Vellai Raja",
    },
    breed: {
      ta: "யாழ்ப்பாண பாரம்பரிய பந்தய இனம் (வெள்ளை)",
      si: "යාපනය පාරම්පරික ධාවන වර්ගය",
      en: "Jaffna Traditional Racing Line (White-Grey)",
    },
    age: { ta: "4 வருடம் 6 மாதம்", si: "අවු. 4 මාස 6", en: "4 Yrs 6 Mos" },
    district: { ta: "பருத்தித்துறை, யாழ்ப்பாணம்", si: "පේදුරුතුඩුව, යාපනය", en: "Point Pedro, Jaffna" },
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
    district: { ta: "பேசாலை, மன்னார்", si: "පේසාලෙයි, මන්නාරම", en: "Pesalai, Mannar" },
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
      ta: "சாவகச்சேரி வீரன்",
      si: "චාවකච්චේරි වීරන්",
      en: "Chavakachcheri Veeran",
    },
    breed: {
      ta: "தென்மராட்சி இரட்டை வண்டி சாம்பியன்",
      si: "තෙන්මාරච්චි යුගල කරත්ත ශූරයා",
      en: "Thenmarachchi Pair-Cart Champion",
    },
    age: { ta: "5 வருடம் 2 மாதம்", si: "අවු. 5 මාස 2", en: "5 Yrs 2 Mos" },
    district: { ta: "சாவகச்சேரி, யாழ்ப்பாணம்", si: "චාවකච්චේරි, යාපනය", en: "Chavakachcheri, Jaffna" },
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
