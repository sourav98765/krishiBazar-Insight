import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { DemoBadge } from '../components/common/DemoBadge';
import { Calculator, AlertCircle, HelpCircle, CheckCircle, Clock } from 'lucide-react';

export const SmartSellingAdvisorPage = () => {
  const { lang } = useLanguage();

  // Inputs
  const [quantity, setQuantity] = useState(1000); // 1,000 kg
  const [currentPrice, setCurrentPrice] = useState(40); // 40 BDT/kg
  const [futurePrice, setFuturePrice] = useState(52); // 52 BDT/kg
  const [holdingDays, setHoldingDays] = useState(7); // 7 days
  const [storageCostPerDay, setStorageCostPerDay] = useState(0.4); // 0.40 BDT/kg/day
  const [spoilagePct, setSpoilagePct] = useState(4); // 4% weight loss or spoilage
  const [transportCost, setTransportCost] = useState(1500);

  // Math
  const currentNetRevenue = (quantity * currentPrice) - transportCost;
  
  const retainedQuantity = quantity * (1 - (spoilagePct / 100));
  const futureGrossRevenue = retainedQuantity * futurePrice;
  const totalStorageCost = quantity * storageCostPerDay * holdingDays;
  const futureNetRevenue = futureGrossRevenue - totalStorageCost - transportCost;

  const netGain = futureNetRevenue - currentNetRevenue;

  // Recommendation rules
  let recommendationLabel = "";
  let recommendationColor = "";
  let recommendationNote = "";

  if (netGain > 2000) {
    recommendationLabel = lang === 'bn' ? 'অপেক্ষা করা আর্থিকভাবে লাভজনক হতে পারে' : 'Waiting May Be Financially Beneficial';
    recommendationColor = 'bg-emerald-100 text-emerald-900 border-emerald-300';
    recommendationNote = lang === 'bn' 
      ? 'সংরক্ষণ খরচ এবং ৪% পচনের ক্ষতি বাদ দিয়েও ভবিষ্যৎ অতিরিক্ত মূল্য আপনার জন্য লাভজনক হতে পারে।' 
      : 'Projected price premium covers storage fees and spoilage decay under given assumptions.';
  } else if (netGain < -1000) {
    recommendationLabel = lang === 'bn' ? 'আজই বিক্রি করা যুক্তিযুক্ত হতে পারে' : 'Selling Now May Be Preferable';
    recommendationColor = 'bg-rose-100 text-rose-900 border-rose-300';
    recommendationNote = lang === 'bn'
      ? 'সংরক্ষণ ব্যয় এবং পণ্যের গুণমান হ্রাসের ঝুঁকির কারণে অপেক্ষা করলে আর্থিক ক্ষতির আশঙ্কা রয়েছে।'
      : 'Storage overhead and spoilage risk erode any potential small price increase.';
  } else {
    recommendationLabel = lang === 'bn' ? 'অনিশ্চিত / তথ্যের ঘাটতি' : 'Neutral / Insufficient Margin';
    recommendationColor = 'bg-amber-100 text-amber-900 border-amber-300';
    recommendationNote = lang === 'bn'
      ? 'লাভের পার্থক্য খুব সামান্য। বাজারের ঝুঁকি না নিয়ে বর্তমান নগদ আয়ে বিক্রি বিবেচনা করা যেতে পারে।'
      : 'Profit margin differential is too small relative to holding and spoilage risks.';
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="pb-6 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-950">
            {lang === 'bn' ? 'স্মার্ট বিক্রয় উপদেষ্টা (Sell Now vs Wait)' : 'Smart Selling Decision Advisor'}
          </h1>
          <DemoBadge text="DECISION SUPPORT" />
        </div>
        <p className="text-sm text-gray-500 mt-1">
          {lang === 'bn' 
            ? 'পচন ক্ষতি, কোল্ড স্টোরেজ বা ঘরের সংরক্ষণ খরচ ও পরিবহন বাদ দিয়ে আজ বিক্রি বনাম অপেক্ষার বাস্তবমুখী গাণিতিক সিদ্ধান্ত।'
            : 'A risk-aware decision framework weighing holding costs and spoilage decay against projected price appreciation.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Form Inputs (7 Cols) */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-gray-200 shadow-xs space-y-4">
          <h3 className="font-bold text-gray-900 text-base pb-2 border-b border-gray-100">
            {lang === 'bn' ? 'আপনার ফসলের তথ্য ও ব্যয়ের হিসাব দিন' : 'Enter Crop Volume and Cost Parameters'}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">{lang === 'bn' ? 'ফসলের পরিমাণ (কেজি)' : 'Total Quantity (KG)'}</label>
              <input 
                type="number" 
                value={quantity} 
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full text-sm bg-gray-50 border border-gray-300 rounded-xl px-3 py-2"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">{lang === 'bn' ? 'আজকের বর্তমান দর (টাকা/কেজি)' : 'Current Price (BDT/KG)'}</label>
              <input 
                type="number" 
                value={currentPrice} 
                onChange={(e) => setCurrentPrice(Number(e.target.value))}
                className="w-full text-sm bg-gray-50 border border-gray-300 rounded-xl px-3 py-2"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">{lang === 'bn' ? 'প্রত্যাশিত ভবিষ্যৎ দর (টাকা/কেজি)' : 'Expected Future Price (BDT/KG)'}</label>
              <input 
                type="number" 
                value={futurePrice} 
                onChange={(e) => setFuturePrice(Number(e.target.value))}
                className="w-full text-sm bg-gray-50 border border-gray-300 rounded-xl px-3 py-2"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">{lang === 'bn' ? 'অপেক্ষার সময়কাল (দিন)' : 'Holding Duration (Days)'}</label>
              <input 
                type="number" 
                value={holdingDays} 
                onChange={(e) => setHoldingDays(Number(e.target.value))}
                className="w-full text-sm bg-gray-50 border border-gray-300 rounded-xl px-3 py-2"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">{lang === 'bn' ? 'সংরক্ষণ খরচ (টাকা/কেজি/দিন)' : 'Storage Fee (BDT/KG/Day)'}</label>
              <input 
                type="number" 
                step="0.1"
                value={storageCostPerDay} 
                onChange={(e) => setStorageCostPerDay(Number(e.target.value))}
                className="w-full text-sm bg-gray-50 border border-gray-300 rounded-xl px-3 py-2"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">{lang === 'bn' ? 'সম্ভাব্য পচন বা ওজন হ্রাস (%)' : 'Expected Spoilage / Decay (%)'}</label>
              <input 
                type="number" 
                value={spoilagePct} 
                onChange={(e) => setSpoilagePct(Number(e.target.value))}
                className="w-full text-sm bg-gray-50 border border-gray-300 rounded-xl px-3 py-2"
              />
            </div>
          </div>
        </div>

        {/* Results & Recommendation (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className={`p-6 rounded-2xl border shadow-xs space-y-4 ${recommendationColor}`}>
            <div className="text-xs font-bold uppercase tracking-wider">{lang === 'bn' ? 'পরামর্শ' : 'Advisory Output'}</div>
            <div className="text-xl sm:text-2xl font-extrabold leading-snug">
              {recommendationLabel}
            </div>
            <p className="text-xs sm:text-sm leading-relaxed opacity-90">
              {recommendationNote}
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs space-y-3">
            <h4 className="font-bold text-gray-900 text-sm">{lang === 'bn' ? 'অর্থনৈতিক তুলনামূলক সারসংক্ষেপ' : 'Financial Breakdown'}</h4>
            
            <div className="flex justify-between text-xs py-1 border-b border-gray-100">
              <span className="text-gray-500">{lang === 'bn' ? 'আজ বিক্রি করলে নিট আয়:' : 'Current Net Return:'}</span>
              <span className="font-bold text-gray-800">৳{currentNetRevenue.toLocaleString()}</span>
            </div>

            <div className="flex justify-between text-xs py-1 border-b border-gray-100">
              <span className="text-gray-500">{lang === 'bn' ? 'পচন পরবর্তী অবশিষ্ট ফসল:' : 'Retained Crop Volume:'}</span>
              <span className="font-bold text-gray-800">{retainedQuantity.toFixed(0)} kg</span>
            </div>

            <div className="flex justify-between text-xs py-1 border-b border-gray-100">
              <span className="text-gray-500">{lang === 'bn' ? 'মোট সংরক্ষণ খরচ:' : 'Total Storage Expense:'}</span>
              <span className="font-bold text-rose-600">-৳{totalStorageCost.toLocaleString()}</span>
            </div>

            <div className="flex justify-between text-xs py-1 border-b border-gray-100">
              <span className="text-gray-500">{lang === 'bn' ? 'ভবিষ্যতে বিক্রি করলে নিট আয়:' : 'Future Net Return:'}</span>
              <span className="font-bold text-gray-800">৳{futureNetRevenue.toLocaleString()}</span>
            </div>

            <div className="flex justify-between text-sm py-2 bg-forest-50 px-3 rounded-xl font-bold">
              <span className="text-forest-900">{lang === 'bn' ? 'সম্ভাব্য লাভ/ক্ষতির ব্যবধান:' : 'Net Gain / Loss Difference:'}</span>
              <span className={netGain >= 0 ? 'text-emerald-700 font-extrabold' : 'text-rose-700 font-extrabold'}>
                {netGain >= 0 ? `+৳${netGain.toLocaleString()}` : `-৳${Math.abs(netGain).toLocaleString()}`}
              </span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
