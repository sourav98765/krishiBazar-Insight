import React, { createContext, useContext, useState, useEffect } from 'react';

const translations = {
  en: {
    siteTitle: 'KrishiBazar Insight',
    tagline: 'Market-Aware Agricultural Price Forecasting & Decision Support',
    navHome: 'Home',
    navPrices: 'Market Prices',
    navForecast: 'Price Prediction',
    navComparison: 'Market Comparison',
    navAdvisor: 'Selling Advisor',
    navAbout: 'About Us',
    navDashboard: 'Farmer Dashboard',
    navLogin: 'Login',
    heroBadge: 'AI-Powered Decision Support for Bangladeshi Farmers',
    heroTitle: 'Make Smart Selling Decisions for Your Crops',
    heroSubtitle: 'Access verified market prices across Bangladesh, forecast price trends with machine learning, and calculate optimal selling times to maximize your income.',
    searchPlaceholder: 'Search agricultural commodities (e.g., Garlic, Green Chilli, Chickpea)...',
    checkPrices: 'Check Market Prices',
    tryAdvisor: 'Try Selling Advisor',
    latestPricesTitle: 'Today’s Verified Market Rates',
    demoNotice: 'DEMO / SAMPLE DATA - Subject to verification against official DAM records',
    popularCommodities: 'Monitored Commodities',
    howItWorksTitle: 'How KrishiBazar Insight Empowers You',
    step1Title: 'Track Verified Prices',
    step1Desc: 'Monitor daily grower, wholesale, and retail rates from the Department of Agricultural Marketing (DAM).',
    step2Title: 'AI Price Forecasting',
    step2Desc: 'Inspect 7-day and 14-day price projections with scientific confidence bounds to anticipate gluts.',
    step3Title: 'Compare Regional Markets',
    step3Desc: 'Calculate transport vs price premiums across nearby wholesale mokams.',
    step4Title: 'Smart Selling Decision',
    step4Desc: 'Evaluate storage costs and spoilage risks to decide whether to sell today or hold.',
    footerCopyright: '© 2026 KrishiBazar Insight. Dedicated to the smallholder farmers of Bangladesh.',
    bilingualToggle: 'বাংলা',
  },
  bn: {
    siteTitle: 'কৃষি বাজার ইনসাইট',
    tagline: 'বাজার-সচেতন কৃষিপণ্যের মূল্য পূর্বাভাস এবং বিক্রির সিদ্ধান্ত সহায়তা',
    navHome: 'হোম',
    navPrices: 'বাজার দর',
    navForecast: 'মূল্য পূর্বাভাস',
    navComparison: 'বাজার তুলনা',
    navAdvisor: 'বিক্রি উপদেষ্টা',
    navAbout: 'আমাদের সম্পর্কে',
    navDashboard: 'কৃষক ড্যাশবোর্ড',
    navLogin: 'লগইন',
    heroBadge: 'বাংলাদেশি কৃষকদের জন্য এআই-চালিত সিদ্ধান্ত সহায়তা',
    heroTitle: 'আপনার ফসলের সঠিক দাম পেতে স্মার্ট সিদ্ধান্ত নিন',
    heroSubtitle: 'সারা দেশের যাচাইকৃত বাজারদর জানুন, মেশিন লার্নিংয়ের মাধ্যমে ভবিষ্যতের দামের পূর্বাভাস দেখুন এবং লাভজনক সময়ে ফসল বিক্রি করুন।',
    searchPlaceholder: 'কৃষি পণ্য অনুসন্ধান করুন (যেমন: রসুন, কাঁচা মরিচ, ছোলা)...',
    checkPrices: 'বাজার দর দেখুন',
    tryAdvisor: 'বিক্রি উপদেষ্টা যাচাই করুন',
    latestPricesTitle: 'আজকের যাচাইকৃত বাজারদর',
    demoNotice: 'ডেমো / নমুনা তথ্য - ডিএএম (DAM) সরকারি তথ্যের সাথে যাচাইযোগ্য',
    popularCommodities: 'নজরদারিকৃত কৃষিপণ্য',
    howItWorksTitle: 'কৃষিবাজার ইনসাইট কীভাবে আপনাকে সাহায্য করে',
    step1Title: 'যাচাইকৃত দর পর্যবেক্ষণ',
    step1Desc: 'কৃষি বিপণন অধিদপ্তর (DAM) থেকে প্রতিদিনের কৃষক, পাইকারি ও খুচরা দর জানুন।',
    step2Title: 'এআই মূল্য পূর্বাভাস',
    step2Desc: 'ভবিষ্যতের ৭ ও ১৪ দিনের সম্ভাব্য দর ও অনিশ্চয়তা সীমা দেখে আগেই প্রস্তুতি নিন।',
    step3Title: 'আঞ্চলিক বাজার তুলনা',
    step3Desc: 'নিকটবর্তী বিভিন্ন পাইকারি মোকামে পরিবহন খরচ বাদ দিয়ে নিট লাভ তুলনা করুন।',
    step4Title: 'স্মার্ট বিক্রির সিদ্ধান্ত',
    step4Desc: 'সংরক্ষণ খরচ ও পচনঝুঁকি হিসাব করে আজই বিক্রি করবেন নাকি ধরে রাখবেন তা জানুন।',
    footerCopyright: '© ২০২৬ কৃষি বাজার ইনসাইট। বাংলাদেশের প্রান্তিক কৃষকদের সেবায় নিবেদিত।',
    bilingualToggle: 'English',
  }
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState('bn'); // Default to Bengali as required for farmer accessibility

  const toggleLang = () => {
    setLang(prev => (prev === 'en' ? 'bn' : 'en'));
  };

  const t = (key) => {
    return translations[lang]?.[key] || translations['en']?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
