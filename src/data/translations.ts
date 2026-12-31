import { Lang } from "@/context/LanguageContext";

export const TRANSLATIONS: Record<
  Lang,
  {
    brandName: string;
    brandSubtitle: string;
    liveTicker: string;
    nav: {
      races: string;
      regions: string;
      exchange: string;
      heritage: string;
      waitlistCta: string;
    };
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      ctaRaces: string;
      ctaExchange: string;
      stats: {
        tracks: string;
        clubs: string;
        northern: string;
        phase2: string;
      };
    };
    races: {
      eyebrow: string;
      title: string;
      subtitle: string;
      provinceLabel: string;
      statusLabel: string;
      allIsland: string;
      allStatus: string;
      emptyTitle: string;
      emptySub: string;
      organizer: string;
      registered: string;
      bullsUnit: string;
      districtSuffix: string;
    };
    marketplace: {
      badge: string;
      title: string;
      subtitle: string;
      previewNoticeTitle: string;
      previewNoticeBody: string;
      previewTag: string;
      estValuation: string;
      opensSoon: string;
      formEyebrow: string;
      formTitle: string;
      formSubtitle: string;
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      districtLabel: string;
      roleLabel: string;
      roles: {
        buyer: string;
        seller: string;
        both: string;
      };
      submitBtn: string;
      successTitle: string;
      successBody: (name: string, role: string, district: string, phone: string) => string;
      registerAnother: string;
    };
    regions: {
      eyebrow: string;
      title: string;
      subtitle: string;
      tracksUnit: string;
      clubsLabel: string;
      registeredUnit: string;
      notableLabel: string;
    };
    heritage: {
      eyebrow: string;
      title: string;
      body: string;
      caption: string;
      point1Title: string;
      point1Body: string;
      point2Title: string;
      point2Body: string;
    };
    footer: {
      tagline: string;
      platformHeading: string;
      submitHeading: string;
      submitBody: string;
      registryDesk: string;
      copyright: string;
      bottomNote: string;
    };
  }
> = {
  ta: {
    brandName: "சவாரி",
    brandSubtitle: "இலங்கை மாட்டு வண்டி சவாரி பதிவு",
    liveTicker: "நேரடி சவாரி: வடமராட்சி (பருத்தித்துறை) & சாவகச்சேரி களங்கள் செயலில் உள்ளன",
    nav: {
      races: "பந்தயங்கள்",
      regions: "களங்கள்",
      exchange: "விற்பனை",
      heritage: "பாரம்பரியம்",
      waitlistCta: "விற்பனை பதிவு",
    },
    hero: {
      badge: "வடக்கு மாகாணம் & இலங்கை மாட்டு வண்டி சவாரி",
      title: "இலங்கையின் பாரம்பரிய மாட்டு வண்டி சவாரி களங்கள் & நேரடி அட்டவணை",
      subtitle:
        "யாழ்ப்பாணம், மன்னார், கிளிநொச்சி, வவுனியா, முல்லைத்தீவு மற்றும் நாடளாவிய ரீதியில் நடைபெறும் பாரம்பரிய மாட்டு வண்டி சவாரி போட்டிகளை உடனுக்குடன் அறிந்து கொள்ளுங்கள். விரைவில் நம்பகமான காளை மாடு வாங்கல்-விற்றல் சேவையும் இணைக்கப்படும்.",
      ctaRaces: "இன்றைய சவாரிகள்",
      ctaExchange: "காளை விற்பனை (விரைவில்)",
      stats: {
        tracks: "செயலில் உள்ள களங்கள்",
        clubs: "பதிவு செய்யப்பட்ட சங்கங்கள்",
        northern: "வடக்கு மாகாண களங்கள்",
        phase2: "காளை விற்பனை (அடுத்த கட்டம்)",
      },
    },
    races: {
      eyebrow: "இலங்கை சவாரி அறிவித்தல்",
      title: "நடைபெறும் & வரவிருக்கும் மாட்டு வண்டி சவாரிகள்",
      subtitle:
        "வடக்கு மாகாணம் மற்றும் இலங்கை முழுவதும் உள்ள மாவட்ட சவாரி சங்கங்களின் உறுதிப்படுத்தப்பட்ட போட்டி அட்டவணை.",
      provinceLabel: "மாகாணம்:",
      statusLabel: "நிலை:",
      allIsland: "முழு இலங்கை",
      allStatus: "அனைத்தும்",
      emptyTitle: "இந்தத் தெரிவிற்கு போட்டிகள் இல்லை",
      emptySub: "முழு அட்டவணையைப் பார்க்க 'முழு இலங்கை' அல்லது 'அனைத்தும்' என்பதைத் தெரிவு செய்யவும்.",
      organizer: "ஏற்பாட்டாளர்",
      registered: "பதிவு",
      bullsUnit: "காளைகள்",
      districtSuffix: "மாவட்டம்",
    },
    marketplace: {
      badge: "அடுத்த கட்ட மேம்பாடு · காளை மாடு பரிமாற்றம்",
      title: "பந்தயக் காளைகள் வாங்கல் & விற்றல் — விரைவில் ஆரம்பம்",
      subtitle:
        "எமது அடுத்த கட்ட மேம்பாட்டில், பந்தயக் காளைகளின் வம்சாவளி, சங்க உறுதிப்படுத்தல் மற்றும் முந்தைய ஓட்டப் பதிவுகளுடன் நேரடியாக வாங்கவும் விற்கவும் முடியும். கீழே மாதிரிப் பட்டியலைப் பார்க்கலாம்.",
      previewNoticeTitle: "தற்போது முன்னோட்ட நிலையில் உள்ளது",
      previewNoticeBody:
        "நேரடி வாங்கல்-விற்றல் அடுத்த கட்டத்தில் திறக்கப்படும். முன்னுரிமை பெற கீழே பதிவு செய்யுங்கள்.",
      previewTag: "மாதிரிப் பதிவு",
      estValuation: "மதிப்பீடு",
      opensSoon: "விரைவில்",
      formEyebrow: "முன்னுரிமைப் பதிவு",
      formTitle: "காளை விற்பனை தளத்தில் முன்பதிவு செய்யுங்கள்",
      formSubtitle:
        "நீங்கள் பந்தயக் காளை விற்க விரும்பும் உரிமையாளராகவோ அல்லது வாங்க விரும்புபவராகவோ இருந்தால், சேவை தொடங்கியதும் உடனடித் தகவல் பெறப் பதிவு செய்யுங்கள்.",
      nameLabel: "உங்கள் பெயர் / தொழுவம்",
      namePlaceholder: "உ-ம்: கந்தசாமி / வடமராட்சி தொழுவம்",
      phoneLabel: "தொலைபேசி / WhatsApp எண்",
      districtLabel: "மாவட்டம்",
      roleLabel: "உங்கள் தேவை",
      roles: {
        buyer: "வாங்குபவர்",
        seller: "விற்பவர்",
        both: "இரண்டும்",
      },
      submitBtn: "விற்பனை தொடங்கும் போது அறிவிக்கவும்",
      successTitle: "சவாரி முன்னுரிமைப் பட்டியலில் இணைந்தீர்கள்",
      successBody: (name, role, district, phone) =>
        `நன்றி ${name}. ${district} மாவட்டத்தில் ${role} ஆக உங்கள் பதிவு சேர்க்கப்பட்டது. சேவை தொடங்கியதும் ${phone} எண்ணில் தொடர்பு கொள்வோம்.`,
      registerAnother: "மற்றொரு தொடர்பை பதிவு செய்ய",
    },
    regions: {
      eyebrow: "மாகாண சவாரி வலயங்கள்",
      title: "இலங்கையின் முக்கிய சவாரி பிரதேசங்கள்",
      subtitle:
        "வடக்கின் பருத்தித்துறை, சாவகச்சேரி, மன்னார் களங்கள் முதல் சிலாபம், நீர்கொழும்பு மற்றும் தெற்கு வரை பாரம்பரிய சவாரி களங்கள்.",
      tracksUnit: "களங்கள்",
      clubsLabel: "சங்கங்கள்:",
      registeredUnit: "பதிவு",
      notableLabel: "பிரபல களம்:",
    },
    heritage: {
      eyebrow: "தமிழ் & இலங்கை பாரம்பரியம்",
      title: "கிராமியப் பெருமை, கைவினை வண்டிகள் & காளைப் பராமரிப்பு",
      body:
        "தைப்பொங்கல், சித்திரைப் புத்தாண்டு மற்றும் ஆலயத் திருவிழாக்களில் வடக்கு மாகாணம் மற்றும் இலங்கை முழுவதும் மாட்டு வண்டி சவாரி தலைமுறை தலைமுறையாக மக்களை ஒன்றிணைத்து வருகிறது. ஒவ்வொரு இலகுரக மர வண்டியும் உள்ளூர் தச்சர்களால் செதுக்கப்பட்டு, பந்தயக் காளைகள் குடும்ப உறுப்பினர்களைப் போலப் பராமரிக்கப்படுகின்றன.",
      caption: "பனை மற்றும் தென்னை மரங்கள் சூழ்ந்த பாரம்பரிய கிராமிய சவாரி களம்.",
      point1Title: "உறுதிப்படுத்தப்பட்ட உள்ளூர் அட்டவணை:",
      point1Body:
        "யாழ்ப்பாணம், மன்னார், கிளிநொச்சி, வவுனியா, முல்லைத்தீவு மற்றும் நாடளாவிய சங்கங்களுடன் இணைந்து வெளியிடப்படுகிறது.",
      point2Title: "காளைகளின் நலன் & நியாயமான விதிகள்:",
      point2Body:
        "கால்நடை மருத்துவப் பரிசோதனை, பாதுகாப்பான மணல் களங்கள் மற்றும் பாரம்பரிய விளையாட்டு ஒழுக்கத்தை ஊக்குவிக்கிறது.",
    },
    footer: {
      tagline:
        "வடக்கு மாகாணம் மற்றும் இலங்கை முழுவதும் உள்ள மாட்டு வண்டி சவாரி களங்கள், சங்கங்கள் மற்றும் ஆர்வலர்களை இணைக்கும் பாரம்பரிய தளம்.",
      platformHeading: "தளம்",
      submitHeading: "உங்கள் ஊர் சவாரியை பதிவு செய்ய",
      submitBody:
        "உங்கள் கிராமம் அல்லது மாவட்டத்தில் மாட்டு வண்டி சவாரி ஏற்பாடு செய்கிறீர்களா? திகதி, தூரம் மற்றும் சங்க விவரங்களைப் பகிர்ந்து அறிவித்தலில் இணையுங்கள்.",
      registryDesk: "பதிவு மையம்: யாழ்ப்பாணம் · மன்னார் · கிளிநொச்சி · வவுனியா · சிலாபம்",
      copyright: "சவாரி (Savari). இலங்கைக்காக உருவாக்கப்பட்டது.",
      bottomNote: "பாரம்பரிய மாட்டு வண்டி சவாரி பதிவு · காளை விற்பனை விரைவில்",
    },
  },
  si: {
    brandName: "සවාරි",
    brandSubtitle: "ශ්‍රී ලංකා ගොන් කරත්ත සවාරි ලේඛනය",
    liveTicker: "සජීවී තරඟ: පේදුරුතුඩුව (යාපනය) සහ චාවකච්චේරි ධාවන පථ ක්‍රියාත්මකයි",
    nav: {
      races: "තරඟ",
      regions: "කලාප",
      exchange: "විකිණීම",
      heritage: "උරුමය",
      waitlistCta: "විකිණුම් ලැයිස්තුව",
    },
    hero: {
      badge: "උතුරු පළාත සහ දිවයින පුරා ගොන් කරත්ත සවාරි",
      title: "ශ්‍රී ලංකාවේ පාරම්පරික ගොන් කරත්ත සවාරි ධාවන පථ සහ සජීවී කාලසටහන්",
      subtitle:
        "යාපනය, මන්නාරම, කිලිනොච්චිය, වවුනියාව, හලාවත සහ දිවයින පුරා පැවැත්වෙන පාරම්පරික ගොන් කරත්ත තරඟ සජීවීව බලන්න. විශ්වාසදායී ගොන් මිලදී ගැනීම සහ විකිණීම ඊළඟ අදියරේදී ආරම්භ වේ.",
      ctaRaces: "වත්මන් තරඟ බලන්න",
      ctaExchange: "ගොන් විකිණීම (ළඟදීම)",
      stats: {
        tracks: "ක්‍රියාත්මක ධාවන පථ",
        clubs: "ලියාපදිංචි සංගම්",
        northern: "උතුරු පළාත් ධාවන පථ",
        phase2: "ගොන් විකිණීම (ඊළඟ අදියර)",
      },
    },
    races: {
      eyebrow: "දිවයින පුරා තරඟ ගැසට් පත්‍රය",
      title: "වත්මන් සහ ඉදිරි ගොන් කරත්ත සවාරි තරඟ",
      subtitle:
        "උතුරු පළාත සහ දිවයින පුරා දිස්ත්‍රික් සවාරි සංගම් විසින් තහවුරු කරන ලද තරඟ කාලසටහන්.",
      provinceLabel: "පළාත:",
      statusLabel: "තත්ත්වය:",
      allIsland: "මුළු දිවයින",
      allStatus: "සියල්ල",
      emptyTitle: "මෙම තේරීමට තරඟ නොමැත",
      emptySub: "සම්පූර්ණ කාලසටහන බැලීමට 'මුළු දිවයින' හෝ 'සියල්ල' තෝරන්න.",
      organizer: "සංවිධායක",
      registered: "ලියාපදිංචි",
      bullsUnit: "ගොනුන්",
      districtSuffix: "දිස්ත්‍රික්කය",
    },
    marketplace: {
      badge: "ඊළඟ අදියර · විශ්වාසදායී ගොන් හුවමාරුව",
      title: "ධාවන ගොනුන් මිලදී ගැනීම සහ විකිණීම — ළඟදීම",
      subtitle:
        "අපගේ ඊළඟ අදියරේදී, පෙළපත් විස්තර, සංගම් සහතික සහ පෙර ධාවන වාර්තා සමඟ ධාවන ගොනුන් සෘජුවම මිලදී ගැනීමට සහ විකිණීමට හැකි වේ.",
      previewNoticeTitle: "දැනට පෙරදසුන් අදියරේ පවතී",
      previewNoticeBody:
        "සෘජු මිලදී ගැනීම සහ විකිණීම 2 වන අදියරේදී විවෘත වේ. ප්‍රමුඛතාවය සඳහා පහතින් ලියාපදිංචි වන්න.",
      previewTag: "පෙරදසුන",
      estValuation: "ඇස්තමේන්තු මිල",
      opensSoon: "ළඟදීම",
      formEyebrow: "මුල් ලියාපදිංචිය",
      formTitle: "ගොන් හුවමාරු ලැයිස්තුවේ ඔබේ ස්ථානය වෙන් කරගන්න",
      formSubtitle:
        "ඔබ ධාවන ගොනෙකු විකිණීමට හෝ මිලදී ගැනීමට බලාපොරොත්තු වන්නේ නම්, සේවාව ආරම්භ වූ වහාම දැනුම් දීමට ලියාපදිංචි වන්න.",
      nameLabel: "ඔබේ නම / ගාලේ නම",
      namePlaceholder: "උදා: නිමල් පෙරේරා / මහවැව ගාල",
      phoneLabel: "දුරකථන / WhatsApp අංකය",
      districtLabel: "දිස්ත්‍රික්කය",
      roleLabel: "ඔබේ අවශ්‍යතාවය",
      roles: {
        buyer: "ගැනුම්කරු",
        seller: "විකුණුම්කරු",
        both: "දෙකම",
      },
      submitBtn: "විකිණීම ආරම්භ වූ විට දැනුම් දෙන්න",
      successTitle: "සවාරි ප්‍රමුඛතා ලැයිස්තුවේ ලියාපදිංචි විය",
      successBody: (name, role, district, phone) =>
        `ස්තූතියි ${name}. ${district} දිස්ත්‍රික්කයේ ${role} ලෙස ඔබේ තොරතුරු සටහන් කර ගත්තා. සේවාව ආරම්භ වූ විට ${phone} අංකයට දැනුම් දෙන්නෙමු.`,
      registerAnother: "තවත් අංකයක් ලියාපදිංචි කරන්න",
    },
    regions: {
      eyebrow: "පළාත් ධාවන කලාප",
      title: "ශ්‍රී ලංකාවේ ප්‍රධාන සවාරි කලාප",
      subtitle:
        "උතුරේ පේදුරුතුඩුව, චාවකච්චේරි සහ මන්නාරම සිට වයඹ, මීගමුව සහ දකුණ දක්වා පාරම්පරික ධාවන පථ.",
      tracksUnit: "ධාවන පථ",
      clubsLabel: "සංගම්:",
      registeredUnit: "ලියාපදිංචි",
      notableLabel: "ප්‍රසිද්ධ පථය:",
    },
    heritage: {
      eyebrow: "ජීවමාන ශ්‍රී ලාංකික උරුමය",
      title: "ගැමි අභිමානය, අත්කම් කරත්ත සහ ගොන් රැකවරණය",
      body:
        "තෛපොංගල්, සිංහල-දෙමළ අලුත් අවුරුද්ද සහ ආගමික උත්සව සමයේදී උතුරු පළාත සහ දිවයින පුරා ගොන් කරත්ත සවාරි පරම්පරා ගණනාවක් පුරා ගම්මාන එක්සත් කරයි.",
      caption: "පොල් සහ තල් ගස් අතර පිහිටි පාරම්පරික ගැමි ධාවන පථය.",
      point1Title: "තහවුරු කළ දේශීය කාලසටහන්:",
      point1Body:
        "උතුරු, වයඹ, බස්නාහිර සහ දකුණු පළාත් සංගම් සමඟ සෘජුවම ප්‍රකාශයට පත් කෙරේ.",
      point2Title: "සත්ත්ව සුභසාධනය සහ සාධාරණ නීති:",
      point2Body:
        "පශු වෛද්‍ය පරීක්ෂණ, ආරක්ෂිත වැලි ධාවන පථ සහ පාරම්පරික ක්‍රීඩා විනය ප්‍රවර්ධනය කරයි.",
    },
    footer: {
      tagline:
        "උතුරු පළාත සහ ශ්‍රී ලංකාව පුරා ගොන් කරත්ත සවාරි ධාවන පථ, සංගම් සහ ලෝලීන් සම්බන්ධ කරන පාරම්පරික වේදිකාව.",
      platformHeading: "වේදිකාව",
      submitHeading: "ඔබේ ගමේ තරඟයක් එක් කරන්න",
      submitBody:
        "දිස්ත්‍රික් හෝ උත්සව සවාරි තරඟයක් සංවිධානය කරනවාද? දිනය, දුර සහ සංගමයේ විස්තර අප වෙත එවන්න.",
      registryDesk: "ලේඛන අංශය: යාපනය · මන්නාරම · කිලිනොච්චිය · වවුනියාව · හලාවත",
      copyright: "සවාරි (Savari). ශ්‍රී ලංකාව වෙනුවෙන්.",
      bottomNote: "පාරම්පරික ගොන් කරත්ත සවාරි ලේඛනය · ගොන් විකිණීම ළඟදීම",
    },
  },
  en: {
    brandName: "Savari",
    brandSubtitle: "Sri Lanka Bull Racing Registry",
    liveTicker: "LIVE TODAY: Vadamarachchi (Point Pedro) & Chavakachcheri Tracks Active",
    nav: {
      races: "Races",
      regions: "Regions",
      exchange: "Exchange",
      heritage: "Heritage",
      waitlistCta: "Buy & Sell Waitlist",
    },
    hero: {
      badge: "Northern Province & Island-Wide Bull Cart Racing",
      title: "Sri Lanka's Traditional Bull Racing Tracks, Live Schedules & Heritage",
      subtitle:
        "Follow live and upcoming Savari (Thirikkal) races across Jaffna, Mannar, Kilinochchi, Vavuniya, Mullaitivu, and island-wide tracks. Verified bull buying and selling launches in our next upgrade.",
      ctaRaces: "Today's Races",
      ctaExchange: "Bull Exchange (Soon)",
      stats: {
        tracks: "Active Village Tracks",
        clubs: "Registered Guilds",
        northern: "Northern Province Tracks",
        phase2: "Bull Trading (Phase II)",
      },
    },
    races: {
      eyebrow: "Island-Wide Race Gazette",
      title: "Current & Upcoming Races Across Sri Lanka",
      subtitle:
        "Verified schedules from Northern Province and island-wide district racing associations. Tap a province or status to filter.",
      provinceLabel: "Province:",
      statusLabel: "Status:",
      allIsland: "All Island",
      allStatus: "All",
      emptyTitle: "No scheduled races match this filter",
      emptySub: "Select 'All Island' or 'All' to view the complete Sri Lankan racing calendar.",
      organizer: "Organizer",
      registered: "Registered",
      bullsUnit: "Bulls",
      districtSuffix: "District",
    },
    marketplace: {
      badge: "Phase II Upgrade · Verified Bull Exchange",
      title: "Buy & Sell Racing Bulls — Launching Next",
      subtitle:
        "In our next upgrade, stable owners and breeders will trade racing bulls directly with verified pedigree details, guild endorsements, and track timings. Preview upcoming listings below.",
      previewNoticeTitle: "Currently in Preview Mode",
      previewNoticeBody:
        "Direct buying & selling opens in Phase II. Join the early access list below to list or inquire first.",
      previewTag: "Preview",
      estValuation: "Est. Valuation",
      opensSoon: "Opens Soon",
      formEyebrow: "Early Access Registry",
      formTitle: "Reserve Your Place on the Savari Exchange",
      formSubtitle:
        "Whether you own a trained racing bull to sell or are looking to buy a proven sprinter, register to be notified when trading opens.",
      nameLabel: "Your Name / Stable Name",
      namePlaceholder: "e.g. Kandasamy / Vadamarachchi Stables",
      phoneLabel: "Mobile / WhatsApp Number",
      districtLabel: "District",
      roleLabel: "I am interested as a",
      roles: {
        buyer: "Buyer",
        seller: "Seller",
        both: "Both",
      },
      submitBtn: "Notify Me When Trading Opens",
      successTitle: "Registered on the Savari Waitlist",
      successBody: (name, role, district, phone) =>
        `Thank you, ${name}. We noted your interest as a ${role} in ${district} and will contact you on ${phone} when the Exchange launches.`,
      registerAnother: "Register another contact",
    },
    regions: {
      eyebrow: "Provincial Circuits",
      title: "Major Racing Regions of Sri Lanka",
      subtitle:
        "Centered on the Northern Peninsula's historic sand tracks and connected to Wayamba, Western Coastal, and Southern racing grounds.",
      tracksUnit: "Tracks",
      clubsLabel: "Clubs:",
      registeredUnit: "Registered",
      notableLabel: "Famous Track:",
    },
    heritage: {
      eyebrow: "Living Sri Lankan Heritage",
      title: "Village Pride, Handcrafted Carts & Respect for the Bulls",
      body:
        "From Thai Pongal in Jaffna and Mannar to Sinhala & Tamil New Year and temple festivals, Savari bullock cart racing has united communities for generations. Every lightweight wooden cart is hand-balanced by local carpenters, and every bull is raised with pride and care.",
      caption: "Traditional village racing ground lined with palms during the seasonal festival.",
      point1Title: "Authentic Local Schedules:",
      point1Body:
        "Published directly with racing associations in Jaffna, Mannar, Kilinochchi, Vavuniya, Mullaitivu, and across Sri Lanka.",
      point2Title: "Welfare & Fair Track Rules:",
      point2Body:
        "Promoting veterinary checks, safe sand tracks, and traditional sportsmanship on every race day.",
    },
    footer: {
      tagline:
        "Sri Lanka's traditional bull racing directory — uniting Northern Province and island-wide tracks, guilds, and enthusiasts.",
      platformHeading: "Platform",
      submitHeading: "Submit a Village Race",
      submitBody:
        "Organizing a district or festival Savari race? Share your track date, distance, and club details to be listed in the gazette.",
      registryDesk: "Registry Desk: Jaffna · Mannar · Kilinochchi · Vavuniya · Chilaw",
      copyright: "Savari (சவாரி). Built for Sri Lanka.",
      bottomNote: "Traditional Bull Racing Registry · Verified Bull Exchange Coming Soon",
    },
  },
};
