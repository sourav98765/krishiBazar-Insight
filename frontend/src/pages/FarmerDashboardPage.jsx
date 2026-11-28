import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { DemoBadge } from '../components/common/DemoBadge';
import { UserCheck, MapPin, Bell, Sprout, ArrowUpRight, TrendingUp } from 'lucide-react';
import { SAMPLE_COMMODITIES } from '../services/mockData';

export const FarmerDashboardPage = () => {
  const { lang } = useLanguage();
  const [preferredDistrict, setPreferredDistrict] = useState('Bogura');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Welcome banner */}
      <div className="bg-gradient-to-r from-forest-800 to-forest-900 rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-forest-700 text-agri-lightGreen">
              {lang === 'bn' ? 'স্বাগতম, কৃষক ভাই' : 'Farmer Profile'}
            </span>
            <DemoBadge text="MEMBER VIEW" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            {lang === 'bn' ? 'রহিম মিয়া — কৃষক ড্যাশবোর্ড' : 'Rahim Mia — Farmer Dashboard'}
          </h1>
          <p className="text-xs sm:text-sm text-gray-300 flex items-center space-x-1">
            <MapPin className="w-3.5 h-3.5 text-forest-400" />
            <span>{lang === 'bn' ? 'পছন্দের এলাকা: বগুড়া জেলা (শিবগঞ্জ উপজেলা)' : 'Preferred District: Bogura (Shibganj Upazila)'}</span>
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="bg-white/10 backdrop-blur px-4 py-3 rounded-2xl border border-white/20 text-center">
            <div className="text-xs text-gray-300">{lang === 'bn' ? 'সক্রিয় সতর্কতা' : 'Active Alerts'}</div>
            <div className="text-xl font-bold text-agri-yellow">২ টি</div>
          </div>
        </div>
      </div>

      {/* Pinned / Preferred Commodities */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">
            {lang === 'bn' ? 'আমার নজরদারিকৃত ফসল (বগুড়া মোকাম দর)' : 'My Pinned Crops (Local Rates)'}
          </h2>
          <span className="text-xs text-forest-700 font-semibold cursor-pointer hover:underline">
            {lang === 'bn' ? '+ নতুন ফসল যোগ করুন' : '+ Add Crop'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {SAMPLE_COMMODITIES.slice(0, 3).map((crop) => (
            <div key={crop.id} className="bg-white p-5 rounded-2xl border border-gray-200/90 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-forest-50 text-forest-800">
                  {crop.category}
                </span>
                <span className="text-xs font-bold text-emerald-600 flex items-center">
                  <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />
                  {crop.trend}
                </span>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 text-base">{crop.name}</h3>
                <div className="text-2xl font-extrabold text-forest-900 mt-1">
                  ৳{crop.latestPrice} <span className="text-xs text-gray-500 font-normal">/{crop.unit}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                <span>{crop.market}</span>
                <span className="text-amber-800 font-bold">[DEMO]</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Saved Alerts */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4 shadow-xs">
        <div className="flex items-center space-x-2 text-forest-900 font-bold text-base">
          <Bell className="w-5 h-5 text-forest-600" />
          <span>{lang === 'bn' ? 'সংরক্ষিত মূল্য সতর্কতা (Price Alerts)' : 'Saved Price Alerts'}</span>
        </div>

        <div className="divide-y divide-gray-100 text-xs sm:text-sm text-gray-700">
          <div className="py-3 flex items-center justify-between">
            <div>
              <span className="font-bold text-gray-900">কাঁচা মরিচ (Green Chilli):</span>{' '}
              {lang === 'bn' ? 'পাইকারি দর ৳১৫০/কেজির বেশি হলে এসএমএস পাঠান' : 'Notify when wholesale exceeds BDT 150/kg'}
            </div>
            <span className="px-2 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
              {lang === 'bn' ? 'সক্রিয়' : 'Active'}
            </span>
          </div>

          <div className="py-3 flex items-center justify-between">
            <div>
              <span className="font-bold text-gray-900">রসুন (Garlic):</span>{' '}
              {lang === 'bn' ? 'পাইকারি দর ৳২০০/কেজির নিচে নামলে সতর্ক করুন' : 'Notify when wholesale drops below BDT 200/kg'}
            </div>
            <span className="px-2 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
              {lang === 'bn' ? 'সক্রিয়' : 'Active'}
            </span>
          </div>
        </div>
      </div>

    </div>
  );
};
