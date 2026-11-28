import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight, 
  ShieldCheck, 
  BarChart3, 
  Sparkles, 
  Scale, 
  Calculator, 
  Calendar,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DemoBadge } from '../components/common/DemoBadge';
import { SAMPLE_COMMODITIES, SAMPLE_TREND_SERIES } from '../services/mockData';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  Legend 
} from 'recharts';

export const HomePage = () => {
  const { lang, t } = useLanguage();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/prices?query=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="space-y-16 pb-12">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-b from-forest-900 via-forest-800 to-forest-950 text-white pt-16 pb-20 px-4 sm:px-6 lg:px-8 rounded-b-3xl shadow-xl overflow-hidden">
        {/* Subtle decorative grid background */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#86efac_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

        <div className="relative max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-forest-700/80 border border-forest-500/30 text-agri-lightGreen text-xs sm:text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            <span>{t('heroBadge')}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            {t('heroTitle')}
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-lg text-gray-200 leading-relaxed font-normal">
            {t('heroSubtitle')}
          </p>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto pt-2">
            <div className="relative flex items-center shadow-lg rounded-2xl bg-white p-1.5">
              <Search className="w-6 h-6 text-gray-400 ml-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('searchPlaceholder')}
                className="w-full px-4 py-3 text-sm sm:text-base text-gray-900 rounded-xl focus:outline-none placeholder-gray-400"
              />
              <button
                type="submit"
                className="px-5 py-3 rounded-xl bg-forest-700 hover:bg-forest-800 text-white font-semibold text-sm transition-all flex items-center space-x-1 shrink-0"
              >
                <span>{lang === 'bn' ? 'খুঁজুন' : 'Search'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Quick action buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              to="/prices"
              className="px-6 py-3 rounded-xl bg-agri-yellow text-agri-charcoal hover:bg-yellow-400 font-bold text-sm shadow-md transition-all flex items-center space-x-2"
            >
              <TrendingUp className="w-4 h-4" />
              <span>{t('checkPrices')}</span>
            </Link>
            <Link
              to="/advisor"
              className="px-6 py-3 rounded-xl bg-forest-700/60 hover:bg-forest-700 border border-forest-500/50 text-white font-semibold text-sm transition-all flex items-center space-x-2"
            >
              <Calculator className="w-4 h-4" />
              <span>{t('tryAdvisor')}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. LATEST MARKET PRICES TICKER / CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                {t('latestPricesTitle')}
              </h2>
              <DemoBadge text="DEMO SAMPLE DATA" />
            </div>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              {lang === 'bn' 
                ? 'কৃষি বিপণন অধিদপ্তর (DAM) দৈনিক বাজার বুলেটিন ভিত্তিক পরীক্ষামূলক রেকর্ড' 
                : 'Sample benchmarks based on Department of Agricultural Marketing (DAM) records'}
            </p>
          </div>
          <Link to="/prices" className="text-sm font-semibold text-forest-700 hover:text-forest-800 flex items-center space-x-1">
            <span>{lang === 'bn' ? 'সব বাজারদর দেখুন' : 'View all prices'}</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {SAMPLE_COMMODITIES.map((item) => (
            <div 
              key={item.id}
              className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-xs hover:shadow-md transition-all hover:border-forest-300 relative group"
            >
              <div className="flex items-start justify-between">
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-forest-50 text-forest-800">
                  {item.category}
                </span>
                <span className={`text-xs font-bold flex items-center ${item.isUp ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {item.isUp ? <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" /> : <ArrowDownRight className="w-3.5 h-3.5 mr-0.5" />}
                  {item.trend}
                </span>
              </div>

              <div className="mt-3">
                <h3 className="font-bold text-gray-900 text-sm sm:text-base leading-tight">
                  {item.name}
                </h3>
                <div className="mt-1 flex items-baseline space-x-1">
                  <span className="text-2xl font-extrabold text-forest-900">৳{item.latestPrice}</span>
                  <span className="text-xs text-gray-500">/{item.unit}</span>
                </div>
              </div>

              <div className="mt-3 pt-2.5 border-t border-gray-100 text-[11px] text-gray-500 space-y-0.5">
                <div className="truncate font-medium text-gray-600">{item.market}</div>
                <div className="flex items-center justify-between text-[10px]">
                  <span>{item.date}</span>
                  <span className="text-amber-800 font-semibold">[DEMO]</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. PRICE TREND CHART PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200/90 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 pb-4 border-b border-gray-100 gap-2">
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900">
                  {lang === 'bn' ? 'সাপ্তাহিক মূল্য প্রবণতা (৭ দিন)' : 'Weekly Price Trend (7 Days)'}
                </h3>
                <DemoBadge text="DEMO" />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {lang === 'bn' ? 'পাইকারি বাজারদর (টাকা/কেজি) - রসুন, কাঁচা মরিচ ও ছোলা' : 'Wholesale rates (BDT/kg) for Garlic, Green Chilli & Chickpea'}
              </p>
            </div>
            <div className="text-xs text-gray-500 flex items-center space-x-1">
              <Calendar className="w-4 h-4 text-forest-600" />
              <span>{lang === 'bn' ? '২২ নভেম্বর - ২৮ নভেম্বর ২০২৬' : 'Nov 22 - Nov 28, 2026'}</span>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={SAMPLE_TREND_SERIES} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="date" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e5e7eb', fontSize: '12px' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Line type="monotone" dataKey="garlic" name={lang === 'bn' ? 'রসুন (Garlic)' : 'Garlic'} stroke="#15803d" strokeWidth={2.5} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="greenChilli" name={lang === 'bn' ? 'কাঁচা মরিচ (Green Chilli)' : 'Green Chilli'} stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="chickpea" name={lang === 'bn' ? 'ছোলা (Chickpea)' : 'Chickpea'} stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-forest-950">
            {t('howItWorksTitle')}
          </h2>
          <p className="text-sm sm:text-base text-gray-600 mt-2">
            {lang === 'bn' 
              ? 'কৃষকের সুবিধার্থে সহজ ৪টি ধাপে সম্পূর্ণ বাজার বুদ্ধিমত্তা এবং সিদ্ধান্ত সহায়তা।'
              : 'End-to-end market intelligence and decision support built across 4 straightforward pillars.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-forest-100 shadow-xs hover:border-forest-300 transition-all">
            <div className="w-12 h-12 rounded-xl bg-forest-50 text-forest-700 flex items-center justify-center font-bold text-lg mb-4">
              ১
            </div>
            <h3 className="font-bold text-gray-900 text-base mb-2">{t('step1Title')}</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{t('step1Desc')}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-forest-100 shadow-xs hover:border-forest-300 transition-all">
            <div className="w-12 h-12 rounded-xl bg-forest-50 text-forest-700 flex items-center justify-center font-bold text-lg mb-4">
              ২
            </div>
            <h3 className="font-bold text-gray-900 text-base mb-2">{t('step2Title')}</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{t('step2Desc')}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-forest-100 shadow-xs hover:border-forest-300 transition-all">
            <div className="w-12 h-12 rounded-xl bg-forest-50 text-forest-700 flex items-center justify-center font-bold text-lg mb-4">
              ৩
            </div>
            <h3 className="font-bold text-gray-900 text-base mb-2">{t('step3Title')}</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{t('step3Desc')}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-forest-100 shadow-xs hover:border-forest-300 transition-all">
            <div className="w-12 h-12 rounded-xl bg-forest-50 text-forest-700 flex items-center justify-center font-bold text-lg mb-4">
              ৪
            </div>
            <h3 className="font-bold text-gray-900 text-base mb-2">{t('step4Title')}</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{t('step4Desc')}</p>
          </div>
        </div>
      </section>

      {/* 5. AI PREDICTION & SELLING ADVISOR HIGHLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Card A: Prediction Intro */}
          <div className="bg-gradient-to-br from-forest-800 to-forest-900 text-white p-8 rounded-3xl shadow-lg relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-forest-700 text-agri-lightGreen text-xs font-semibold">
                  ML Forecasting
                </span>
                <BarChart3 className="w-6 h-6 text-agri-lightGreen" />
              </div>
              <h3 className="text-2xl font-bold leading-snug">
                {lang === 'bn' ? 'মেশিন লার্নিং মূল্য পূর্বাভাস' : 'Machine Learning Price Projections'}
              </h3>
              <p className="text-sm text-gray-200 leading-relaxed">
                {lang === 'bn' 
                  ? 'বিগত বছরের তথ্য, ঋতুভিত্তিক প্রভাব ও বাজারের ওঠানামা বিশ্লেষণ করে সম্ভাব্য ৭ এবং ১৪ দিনের পূর্বাভাস জানুন। প্রতি পূর্বাভাসে স্পষ্ট অনিশ্চয়তা পরিসীমা অন্তর্ভুক্ত।'
                  : 'Time-series analysis using historical DAM trends, seasonality models, and statistical bounds (1-day, 7-day, 14-day horizons). Never presented as guaranteed facts.'}
              </p>
            </div>
            <div className="pt-6">
              <Link 
                to="/forecast" 
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-white text-forest-900 font-bold text-sm hover:bg-gray-100 transition-all"
              >
                <span>{lang === 'bn' ? 'পূর্বাভাস দেখুন' : 'Explore Forecasts'}</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Card B: Smart Selling Advisor */}
          <div className="bg-white border border-gray-200/90 p-8 rounded-3xl shadow-xs flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold">
                  Decision Support
                </span>
                <Calculator className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 leading-snug">
                {lang === 'bn' ? 'স্মার্ট বিক্রয় উপদেষ্টা: আজ বেচবেন না অপেক্ষা করবেন?' : 'Smart Selling Advisor: Sell Now or Wait?'}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {lang === 'bn' 
                  ? 'কেবল ভবিষ্যৎ দাম দেখেই সিদ্ধান্ত নয়—প্রতিদিনের কোল্ড স্টোরেজ বা ঘরের সংরক্ষণ খরচ, পরিবহন ব্যয় এবং পচনের হার বাদ দিয়ে প্রকৃত নিট মুনাফা যাচাই করুন।'
                  : 'A mathematical calculator evaluating net return after storage costs, transport overhead, and perishable spoilage decay.'}
              </p>
            </div>
            <div className="pt-6">
              <Link 
                to="/advisor" 
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-forest-700 text-white font-bold text-sm hover:bg-forest-800 transition-all shadow-sm"
              >
                <span>{lang === 'bn' ? 'উপদেষ্টা ক্যালকুলেটর' : 'Launch Decision Calculator'}</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 6. SCIENTIFIC GUARANTEE & PROVENANCE NOTICE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-forest-50/80 border border-forest-200/80 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6">
          <div className="w-14 h-14 rounded-2xl bg-forest-700 text-white flex items-center justify-center shrink-0 shadow-md">
            <ShieldCheck className="w-8 h-8 text-agri-lightGreen" />
          </div>
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-base sm:text-lg font-bold text-forest-950">
              {lang === 'bn' ? 'শূন্য কাল্পনিক তথ্য নীতি (Zero Fabricated Data Guarantee)' : 'Strict Scientific Data Lineage'}
            </h4>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              {lang === 'bn'
                ? 'কৃষি বাজার ইনসাইট প্ল্যাটফর্মে কোনো মনগড়া দাম বা ভুয়া পূর্বাভাস দেওয়া হয় না। সকল ঐতিহাসিক তথ্য সরাসরি সরকারি ও গবেষণামূলক উৎস থেকে সংগৃহীত এবং পূর্বাভাসের ক্ষেত্রে স্পষ্ট মডেলের সংস্করণ ও শতকরা নির্ভুলতা উল্লেখ থাকে।'
                : 'KrishiBazar Insight strictly forbids fabricated data. All historical numbers cite official sources (DAM, Mendeley Data), and forecasts are explicitly tagged with model versions and confidence intervals.'}
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};
