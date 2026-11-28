import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ShieldCheck, Award, BookOpen, Database, Users } from 'lucide-react';

export const AboutPage = () => {
  const { lang } = useLanguage();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Title */}
      <div className="text-center space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-forest-950">
          {lang === 'bn' ? 'কৃষি বাজার ইনসাইট পরিচিতি' : 'About KrishiBazar Insight'}
        </h1>
        <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
          {lang === 'bn'
            ? 'বাংলাদেশের ক্ষুদ্র ও প্রান্তিক কৃষকদের জন্য বাজার সচেতনতা, মূল্য পূর্বাভাস এবং সঠিক সময়ে ফসল বিক্রির সিদ্ধান্ত সহায়তা প্রকল্প।'
            : 'A research-driven open initiative empowering Bangladeshi smallholder farmers with verified agricultural price intelligence and machine learning forecasting.'}
        </p>
      </div>

      {/* Mission Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-200/90 shadow-xs space-y-3">
          <Database className="w-8 h-8 text-forest-700" />
          <h3 className="font-bold text-gray-900 text-base">{lang === 'bn' ? 'যাচাইকৃত ডেটা সোর্স' : 'Verified Data Provenance'}</h3>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            {lang === 'bn'
              ? 'কৃষি বিপণন অধিদপ্তর (DAM) এবং মেন্ডেলে ডাটা (AgriPriceBD) থেকে যাচাইকৃত তথ্যের সমন্বয়।'
              : 'Synthesized from official Department of Agricultural Marketing records and peer-reviewed datasets.'}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-200/90 shadow-xs space-y-3">
          <Award className="w-8 h-8 text-forest-700" />
          <h3 className="font-bold text-gray-900 text-base">{lang === 'bn' ? 'বৈজ্ঞানিক সততা' : 'Scientific Integrity'}</h3>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            {lang === 'bn'
              ? 'পূর্বাভাসকে কখনোই নিশ্চিত বাজার দর হিসেবে প্রচার করা হয় না; বরং স্পষ্ট অনিশ্চয়তা পরিসীমা যুক্ত থাকে।'
              : 'Predictions are never conflated with observed prices. Confidence intervals ensure transparent risk communication.'}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-200/90 shadow-xs space-y-3">
          <Users className="w-8 h-8 text-forest-700" />
          <h3 className="font-bold text-gray-900 text-base">{lang === 'bn' ? 'কৃষকবান্ধব নকশা' : 'Farmer-Centric UX'}</h3>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            {lang === 'bn'
              ? 'সহজ বাংলা ভাষা, বড় অক্ষর এবং মোবাইল ফোনে দ্রুত লোড হওয়ার সুবিধাসহ তৈরি।'
              : 'Accessible Bengali typography and responsive layouts optimized for mobile field viewports.'}
          </p>
        </div>
      </div>

    </div>
  );
};
