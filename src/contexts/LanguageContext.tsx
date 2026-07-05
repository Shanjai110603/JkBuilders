import React, { createContext, useContext, useEffect, useState } from 'react';

type Language = 'en' | 'ta';

interface TranslationDictionary {
  [key: string]: {
    en: string;
    ta: string;
  };
}

const TRANSLATIONS: TranslationDictionary = {
  // Navigation
  'nav.home': { en: 'Home', ta: 'முகப்பு' },
  'nav.about': { en: 'About Us', ta: 'எங்களைப் பற்றி' },
  'nav.services': { en: 'Our Services', ta: 'சேவைகள்' },
  'nav.projects': { en: 'Our Projects', ta: 'திட்டங்கள்' },
  'nav.gallery': { en: 'Gallery', ta: 'புகைப்படங்கள்' },
  'nav.testimonials': { en: 'Testimonials', ta: 'மதிப்புரைகள்' },
  'nav.process': { en: 'Build Process', ta: 'கட்டுமான முறை' },
  'nav.calculator': { en: 'Cost Calculator', ta: 'மதிப்பீட்டாளர்' },
  'nav.contact': { en: 'Contact', ta: 'தொடர்புக்கு' },
  'nav.freeQuote': { en: 'Free Quote', ta: 'இலவச மதிப்பீடு' },
  'nav.callNow': { en: 'Call Now', ta: 'அழைக்க' },

  // Hero Section
  'hero.badge': { en: '✦ Trusted since 2004 ✦', ta: '✦ 2004 முதல் நம்பிக்கையானவை ✦' },
  'hero.title1': { en: 'Building Dream Homes', ta: 'கனவு இல்லங்களை' },
  'hero.title2': { en: 'with Quality, Trust', ta: 'தரத்துடனும், நம்பிக்கையுடனும்' },
  'hero.title3': { en: '& Precision', ta: 'மற்றும் துல்லியத்துடன் உருவாக்குவோம்' },
  'hero.subtitle': { 
    en: 'Premium Residential & Commercial Construction in Udumalpet, Tamil Nadu. Turnkey projects · Architectural design · Vasthu consultation', 
    ta: 'உடுமலைப்பேட்டையில் சிறந்த குடியிருப்பு மற்றும் வணிக கட்டுமான நிறுவனமாகும். முழுமையான கட்டுமான சேவைகள் · வரைபட வடிவமைப்பு · வாஸ்து ஆலோசனை' 
  },
  'hero.cta.consultation': { en: 'Get Free Consultation', ta: 'ஆலோசனை பெற' },
  'hero.cta.projects': { en: 'Explore Projects', ta: 'திட்டங்களை பார்க்க' },

  // Stats
  'stat.projects': { en: 'Projects Delivered', ta: 'நிறைவுற்ற திட்டங்கள்' },
  'stat.experience': { en: 'Years of Experience', ta: 'ஆண்டுகள் அனுபவம்' },
  'stat.engineers': { en: 'Expert Engineers', ta: 'வல்லுநர்கள்' },
  'stat.cities': { en: 'Cities Covered', ta: 'சேவை வழங்கும் நகரங்கள்' },

  // Calculator Preview
  'calc.label': { en: 'Cost Calculator', ta: 'செலவு மதிப்பீட்டாளர்' },
  'calc.title': { en: 'Estimate Your Construction Budget', ta: 'கட்டுமான செலவை கணக்கிடுங்கள்' },
  'calc.subtitle': { 
    en: 'Get a quick cost estimate based on your built-up area, construction type, and quality preferences.', 
    ta: 'உங்கள் நிலத்தின் பரப்பளவு, கட்டுமான வகை மற்றும் தர விருப்பங்களின் அடிப்படையில் உடனடி செலவு மதிப்பீட்டைப் பெறுங்கள்.' 
  },
  'calc.formTitle': { en: 'Quick Estimate Calculator', ta: 'உடனடி செலவு கணக்கீடு' },
  'calc.area': { en: 'Built-up Area', ta: 'கட்டுமான பரப்பளவு' },
  'calc.type': { en: 'Construction Type', ta: 'கட்டுமான வகை' },
  'calc.quality': { en: 'Finish Quality', ta: 'பொருட்களின் தரம்' },
  'calc.button': { en: 'Calculate Estimate', ta: 'மதிப்பீட்டை கணக்கிடு' },
  'calc.resultTitle': { en: 'Estimated Cost Range', ta: 'மதிப்பிடப்பட்ட கட்டுமான செலவு' },
  'calc.basedOn': { en: 'Based on {quality} grade · {type}', ta: '{quality} தரம் · {type} வகையின் அடிப்படையில்' },
  'calc.timeline': { en: 'Timeline', ta: 'கால அளவு' },
  'calc.perSqft': { en: 'Per Sq.ft.', ta: 'சதுர அடிக்கு' },
  'calc.detailedQuote': { en: 'Get Detailed Quote', ta: 'விரிவான அறிக்கை பெற' },

  // General CTA / Footer
  'cta.ready': { en: 'Ready to Start?', ta: 'தொடங்க தயாரா?' },
  'cta.title': { en: "Let's Build Your Dream Home Together", ta: 'உங்கள் கனவு இல்லத்தை இணைந்து உருவாக்குவோம்' },
  'cta.desc': { 
    en: 'Get a free consultation from our expert team. We\'ll assess your site, understand your vision, and provide a detailed cost estimate.', 
    ta: 'எங்கள் நிபுணர் குழுவிடம் இருந்து இலவச ஆலோசனையைப் பெறுங்கள். உங்கள் இடத்தை ஆய்வு செய்து, திட்டத்தை விளக்கி, துல்லியமான மதிப்பீட்டை வழங்குவோம்.' 
  },
  'cta.whatsapp': { en: 'WhatsApp Us', ta: 'வாட்ஸ்அப் செய்ய' },
  'cta.callDirect': { en: 'Call us directly', ta: 'நேரடியாக அழைக்க' }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, replacements?: Record<string, string>) => string;
  isTamil: boolean;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  t: (key) => key,
  isTamil: false,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('jk-lang') as Language;
    return saved || 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('jk-lang', lang);
  };

  const t = (key: string, replacements?: Record<string, string>): string => {
    const entry = TRANSLATIONS[key];
    if (!entry) return key;
    
    let text = entry[language];
    if (replacements) {
      Object.entries(replacements).forEach(([k, v]) => {
        text = text.replace(`{${k}}`, v);
      });
    }
    return text;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isTamil: language === 'ta' }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
