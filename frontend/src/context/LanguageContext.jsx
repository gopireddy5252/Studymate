import React, { createContext, useContext, useState } from 'react';

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'te', label: 'Telugu', nativeLabel: 'తెలుగు' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिंदी' },
  { code: 'ta', label: 'Tamil', nativeLabel: 'தமிழ்' },
];

const UI_TRANSLATIONS = {
  en: {
    tagline: 'Every Subject. Every Book. Every Language. One Learning Platform.',
    heroTitle: 'Your Entire Academic Journey, One Platform.',
    heroSubtitle:
      'Discover university textbooks, download authorised study resources, explore previous examination papers and understand every concept in your preferred language – all in one place, completely free.',
    quote: 'Education is not about learning in one language. It is about understanding without limits.',
    quoteAuthor: '— The StudyMate Vision',
    supportingMsg: 'Learn in your language. Prepare with confidence. Build your future.',
    ctaPrimary: 'Explore Learning Resources',
    ctaSecondary: 'Explore Universities',
    login: 'Login',
    getStarted: 'Get Started',
  },
  te: {
    tagline: 'ప్రతి సబ్జెక్ట్. ప్రతి పుస్తకం. ప్రతి భాష. ఒకే అభ్యాస వేదిక.',
    heroTitle: 'మీ పూర్తి విద్యా ప్రయాణం, ఒకే వేదికపై.',
    heroSubtitle:
      'యూనివర్సిటీ పాఠ్యపుస్తకాలను కనుగొనండి, అనుమతించబడిన అధ్యయన వనరులను డౌన్‌లోడ్ చేయండి, గత పరీక్షా పత్రాలను పరిశీలించండి మరియు ప్రతి భావనను మీకు నచ్చిన భాషలో అర్థం చేసుకోండి – అన్నీ పూర్తిగా ఉచితంగా.',
    quote: 'విద్య అంటే ఒకే భాషలో నేర్చుకోవడం కాదు. హద్దులు లేకుండా అర్థం చేసుకోవడం.',
    quoteAuthor: '— స్టడీమేట్ దృక్పథం',
    supportingMsg: 'మీ భాషలో నేర్చుకోండి. నమ్మకంతో సిద్ధం కండి. మీ భవిష్యత్తును నిర్మించుకోండి.',
    ctaPrimary: 'అధ్యయన వనరులను చూడండి',
    ctaSecondary: 'విశ్వవిద్యాలయాలను చూడండి',
    login: 'లాగిన్',
    getStarted: 'ప్రారంభించండి',
  },
  hi: {
    tagline: 'हर विषय. हर किताब. हर भाषा. एक ही लर्निंग प्लेटफॉर्म.',
    heroTitle: 'आपकी पूरी शैक्षणिक यात्रा, एक प्लेटफॉर्म पर।',
    heroSubtitle:
      'विश्वविद्यालय की पाठ्यपुस्तकें खोजें, अधिकृत अध्ययन सामग्री डाउनलोड करें, पिछले परीक्षा प्रश्नपत्र देखें और अपनी पसंदीदा भाषा में हर अवधारणा समझें — बिल्कुल मुफ्त।',
    quote: 'शिक्षा का अर्थ केवल एक भाषा में सीखना नहीं है। इसका अर्थ बिना सीमाओं के समझना है।',
    quoteAuthor: '— StudyMate दृष्टिकोण',
    supportingMsg: 'अपनी भाषा में सीखें। आत्मविश्वास से तैयारी करें। अपना भविष्य बनाएं।',
    ctaPrimary: 'अध्ययन संसाधन देखें',
    ctaSecondary: 'विश्वविद्यालय देखें',
    login: 'लॉगिन',
    getStarted: 'शुरू करें',
  },
  ta: {
    tagline: 'ஒவ்வொரு பாடம். ஒவ்வொரு புத்தகம். ஒவ்வொரு மொழி. ஒரே கற்றல் தளம்.',
    heroTitle: 'உங்கள் முழு கல்விப் பயணமும், ஒரே தளத்தில்.',
    heroSubtitle:
      'பல்கலைக்கழகப் பாடப்புத்தகங்களைக் கண்டறியுங்கள், அனுமதிக்கப்பட்ட கல்வி வளங்களைப் பதிவிறக்குங்கள், முந்தைய வினாத்தாள்களை ஆராயுங்கள் — அனைத்தும் முற்றிலும் இலவசம்.',
    quote: 'கல்வி என்பது ஒரே மொழியில் கற்பது அல்ல. எல்லைகள் இன்றி புரிந்துகொள்வதாகும்.',
    quoteAuthor: '— StudyMate பார்வை',
    supportingMsg: 'உங்கள் மொழியில் கற்றுக்கொள்ளுங்கள். நம்பிக்கையுடன் தயாராகுங்கள்.',
    ctaPrimary: 'கற்றல் வளங்களை ஆராயுங்கள்',
    ctaSecondary: 'பல்கலைக்கழகங்களைப் பார்க்க',
    login: 'உள்நுழைக',
    getStarted: 'தொடங்குங்கள்',
  },
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem('studymate_lang') || 'en');

  const changeLanguage = (code) => {
    setLanguage(code);
    localStorage.setItem('studymate_lang', code);
  };

  const t = UI_TRANSLATIONS[language] || UI_TRANSLATIONS.en;

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t, languages: SUPPORTED_LANGUAGES }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
