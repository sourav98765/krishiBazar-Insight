import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { DemoBadge } from '../components/common/DemoBadge';
import { 
  Sparkles, 
  TrendingUp, 
  AlertCircle, 
  Calendar, 
  HelpCircle, 
  Layers, 
  CheckCircle2,
  AlertTriangle 
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  Legend 
} from 'recharts';

const FORECAST_FAN_DATA = [
  { date: '11-25', actual: 210, isObserved: true },
  { date: '11-26', actual: 215, isObserved: true },
  { date: '11-27', actual: 210, isObserved: true },
  { date: '11-28 (Today)', actual: 220, predicted: 220, lower: 220, upper: 220, isObserved: true },
  { date: '11-29 (+1d)', predicted: 224, lower: 218, upper: 230, isObserved: false },
  { date: '11-30 (+2d)', predicted: 228, lower: 220, upper: 236, isObserved: false },
  { date: '12-01 (+3d)', predicted: 231, lower: 221, upper: 241, isObserved: false },
  { date: '12-02 (+4d)', predicted: 235, lower: 223, upper: 247, isObserved: false },
  { date: '12-03 (+5d)', predicted: 238, lower: 224, upper: 252, isObserved: false },
  { date: '12-04 (+6d)', predicted: 242, lower: 226, upper: 258, isObserved: false },
  { date: '12-05 (+7d)', predicted: 245, lower: 228, upper: 262, isObserved: false },
];

export const PricePredictionPage = () => {
  const { lang } = useLanguage();
  const [selectedCrop, setSelectedCrop] = useState('Garlic');
  const [horizon, setHorizon] = useState('7');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="pb-6 border-b border-gray-200">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-950">
            {lang === 'bn' ? 'মেশিন লার্নিং মূল্য পূর্বাভাস' : 'Machine Learning Price Forecasting'}
          </h1>
          <DemoBadge text="EXPERIMENTAL PROTOTYPE" />
        </div>
        <p className="text-sm text-gray-500 mt-1">
          {lang === 'bn' 
            ? 'ঐতিহাসিক তথ্যের টাইম-সিরিজ বিশ্লেষণ (১, ৭ ও ১৪ দিনের পূর্বাভাস এবং অনিশ্চয়তা সীমা)'
            : 'Statistical forecasting using chronological time-series models with 95% confidence intervals.'}
        </p>
      </div>

      {/* STRICT SCIENTIFIC DISCLAIMER BANNER */}
      <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-2xl shadow-xs flex items-start space-x-3">
        <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-amber-900 leading-relaxed">
          <strong className="font-bold">
            {lang === 'bn' ? 'সতর্কবার্তা: পূর্বাভাস নিশ্চিত বাস্তব দর নয়!' : 'Important Notice: Predictions are statistical estimates, not guaranteed market facts!'}
          </strong>{' '}
          {lang === 'bn' 
            ? 'এই পূর্বাভাসগুলো অতীত বাজার ধারা এবং গাণিতিক মডেলের ওপর ভিত্তি করে তৈরি। আবহাওয়া, হঠাৎ আমদানি-রপ্তানি নীতি বা পরিবহন ধর্মঘটের কারণে প্রকৃত দামের তারতম্য হতে পারে।'
            : 'These projections are generated from historical DAM time-series. Unexpected supply shocks, transport disruptions, or policy changes may alter actual realized prices.'}
        </div>
      </div>

      {/* FORECAST CONFIGURATION */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white p-5 rounded-2xl border border-gray-200/90 shadow-xs">
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            {lang === 'bn' ? 'কৃষিপণ্য নির্বাচন' : 'Target Commodity'}
          </label>
          <select 
            value={selectedCrop}
            onChange={(e) => setSelectedCrop(e.target.value)}
            className="w-full text-sm bg-gray-50 border border-gray-300 rounded-xl px-3 py-2"
          >
            <option value="Garlic">Garlic (রসুন)</option>
            <option value="Green Chilli">Green Chilli (কাঁচা মরিচ)</option>
            <option value="Chickpea">Chickpea (ছোলা)</option>
            <option value="Cucumber">Cucumber (শসা)</option>
            <option value="Sweet Pumpkin">Sweet Pumpkin (মিষ্টি কুমড়া)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            {lang === 'bn' ? 'পূর্বাভাস সময়সীমা' : 'Forecast Horizon'}
          </label>
          <select 
            value={horizon}
            onChange={(e) => setHorizon(e.target.value)}
            className="w-full text-sm bg-gray-50 border border-gray-300 rounded-xl px-3 py-2"
          >
            <option value="1">{lang === 'bn' ? '১ দিন (আগামীকাল)' : '1 Day (Tomorrow)'}</option>
            <option value="7">{lang === 'bn' ? '৭ দিন (এক সপ্তাহ)' : '7 Days (One Week)'}</option>
            <option value="14">{lang === 'bn' ? '১৪ দিন (দুই সপ্তাহ)' : '14 Days (Two Weeks)'}</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            {lang === 'bn' ? 'মডেল সংস্করণ' : 'Active Model Version'}
          </label>
          <div className="text-xs font-mono bg-gray-100 text-gray-700 px-3 py-2.5 rounded-xl border border-gray-200">
            XGBoost-Reg-v1.2.0 (MAE: ৳4.82)
          </div>
        </div>
      </div>

      {/* FORECAST FAN CHART */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200/90 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-gray-100">
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-base sm:text-lg font-bold text-gray-900">
                {lang === 'bn' ? `${selectedCrop} - ৭ দিনের মূল্য পূর্বাভাস ফ্যান চার্ট` : `${selectedCrop} - 7-Day Forecast Fan Chart`}
              </h3>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-forest-100 text-forest-800 font-semibold">
                95% Confidence Interval
              </span>
            </div>
            <p className="text-xs text-gray-500">
              {lang === 'bn' ? 'সবুজ রেখা: অতীতের বাস্তব দর | নীল রেখা: এআই পূর্বাভাস | ধূসর এলাকা: সম্ভাব্য উঠানামার সীমা' : 'Green line: Observed market facts | Blue line: Forecast | Shaded area: Uncertainty bounds'}
            </p>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={FORECAST_FAN_DATA} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="date" stroke="#6b7280" fontSize={11} />
              <YAxis stroke="#6b7280" fontSize={11} domain={['dataMin - 10', 'dataMax + 10']} />
              <Tooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: '11px' }} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Area type="monotone" dataKey="upper" name={lang === 'bn' ? 'সর্বোচ্চ সীমা (Upper Bound)' : 'Upper Bound'} stroke="#cbd5e1" fill="#e2e8f0" fillOpacity={0.4} />
              <Area type="monotone" dataKey="lower" name={lang === 'bn' ? 'সর্বনিম্ন সীমা (Lower Bound)' : 'Lower Bound'} stroke="#cbd5e1" fill="#ffffff" fillOpacity={1} />
              <Area type="monotone" dataKey="actual" name={lang === 'bn' ? 'প্রকৃত বাস্তব দর (Observed Fact)' : 'Observed Price'} stroke="#15803d" strokeWidth={3} fillOpacity={0} />
              <Area type="monotone" dataKey="predicted" name={lang === 'bn' ? 'পূর্বাভাস দর (Predicted Modal)' : 'Predicted Modal'} stroke="#2563eb" strokeWidth={2.5} strokeDasharray="4 4" fillOpacity={0} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* METRICS & BENCHMARK SUMMARY */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-gray-200/90 shadow-xs">
          <div className="text-xs text-gray-500 font-semibold">{lang === 'bn' ? 'আগামী ৭ দিনের আনুমানিক দর' : '7-Day Projected Modal'}</div>
          <div className="text-2xl font-extrabold text-forest-900 mt-1">৳245 <span className="text-xs text-gray-500 font-normal">/kg</span></div>
          <div className="text-xs text-emerald-600 font-semibold mt-1">▲ +৳25 (+11.3%) সম্ভাব্য বৃদ্ধি</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-200/90 shadow-xs">
          <div className="text-xs text-gray-500 font-semibold">{lang === 'bn' ? 'সম্ভাব্য নিম্ন ও উচ্চ সীমা' : 'Uncertainty Interval (95%)'}</div>
          <div className="text-2xl font-extrabold text-gray-800 mt-1">৳228 - ৳262</div>
          <div className="text-xs text-gray-500 mt-1">পরিসংখ্যানগত বিচ্যুতি: ±৳17/kg</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-200/90 shadow-xs">
          <div className="text-xs text-gray-500 font-semibold">{lang === 'bn' ? 'মডেল যাচাইকৃত নির্ভুলতা' : 'Historical Test Evaluation'}</div>
          <div className="text-2xl font-extrabold text-blue-700 mt-1">MAE: ৳4.82</div>
          <div className="text-xs text-gray-500 mt-1">RMSE: ৳6.14 | MASE: 0.81</div>
        </div>
      </div>

    </div>
  );
};
