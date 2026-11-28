import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { DemoBadge } from '../components/common/DemoBadge';
import { Scale, Truck, AlertCircle, ArrowRight } from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  Legend 
} from 'recharts';

export const MarketComparisonPage = () => {
  const { lang } = useLanguage();
  const [commodity, setCommodity] = useState('Green Chilli');
  const [quantity, setQuantity] = useState(500); // 500 kg
  const [transportCostA, setTransportCostA] = useState(800); // Local Mokam
  const [transportCostB, setTransportCostB] = useState(3500); // Karwan Bazar Dhaka

  const marketA_Price = 110; // Local
  const marketB_Price = 140; // Dhaka Wholesale

  const revenueA = quantity * marketA_Price;
  const netReturnA = revenueA - transportCostA;

  const revenueB = quantity * marketB_Price;
  const netReturnB = revenueB - transportCostB;

  const netDiff = netReturnB - netReturnA;

  const chartData = [
    { name: 'Local Mokam (Bogura)', grossRevenue: revenueA, transportCost: transportCostA, netReturn: netReturnA },
    { name: 'Karwan Bazar (Dhaka)', grossRevenue: revenueB, transportCost: transportCostB, netReturn: netReturnB },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="pb-6 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-950">
            {lang === 'bn' ? 'আঞ্চলিক বাজার ও নিট লাভ তুলনা' : 'Multi-Market Net Return Comparison'}
          </h1>
          <DemoBadge text="DECISION MODULE" />
        </div>
        <p className="text-sm text-gray-500 mt-1">
          {lang === 'bn'
            ? 'নিকটবর্তী মোকাম এবং দূরবর্তী পাইকারি বাজারের পরিবহন খরচ বাদ দিয়ে প্রকৃত নিট আয়ের তুলনা করুন।'
            : 'Compare expected revenues against freight and handling expenses across regional wholesale hubs.'}
        </p>
      </div>

      {/* INPUTS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-white p-5 rounded-2xl border border-gray-200/90 shadow-xs">
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">{lang === 'bn' ? 'কৃষিপণ্য' : 'Crop'}</label>
          <select 
            value={commodity} 
            onChange={(e) => setCommodity(e.target.value)}
            className="w-full text-sm bg-gray-50 border border-gray-300 rounded-xl px-3 py-2"
          >
            <option value="Green Chilli">Green Chilli (কাঁচা মরিচ)</option>
            <option value="Garlic">Garlic (রসুন)</option>
            <option value="Cucumber">Cucumber (শসা)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">{lang === 'bn' ? 'পরিমাণ (কেজি)' : 'Volume (KG)'}</label>
          <input 
            type="number" 
            value={quantity} 
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="w-full text-sm bg-gray-50 border border-gray-300 rounded-xl px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">{lang === 'bn' ? 'স্থানীয় মোকাম পরিবহন খরচ (টাকা)' : 'Local Transport (BDT)'}</label>
          <input 
            type="number" 
            value={transportCostA} 
            onChange={(e) => setTransportCostA(Number(e.target.value))}
            className="w-full text-sm bg-gray-50 border border-gray-300 rounded-xl px-3 py-2"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">{lang === 'bn' ? 'ঢাকা কারওয়ান বাজার পরিবহন খরচ (টাকা)' : 'Dhaka Freight (BDT)'}</label>
          <input 
            type="number" 
            value={transportCostB} 
            onChange={(e) => setTransportCostB(Number(e.target.value))}
            className="w-full text-sm bg-gray-50 border border-gray-300 rounded-xl px-3 py-2"
          />
        </div>
      </div>

      {/* COMPARISON RESULT SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs space-y-2">
          <div className="text-xs text-gray-500 font-semibold">{lang === 'bn' ? 'স্থানীয় মোকাম (বগুড়া)' : 'Local Mokam (Bogura)'}</div>
          <div className="text-lg font-bold text-gray-800">দর: ৳{marketA_Price}/kg</div>
          <div className="text-2xl font-extrabold text-forest-800">নিট লাভ: ৳{netReturnA.toLocaleString()}</div>
          <div className="text-xs text-gray-500">মোট বিক্রয়: ৳{revenueA.toLocaleString()} | খরচ: ৳{transportCostA}</div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs space-y-2">
          <div className="text-xs text-gray-500 font-semibold">{lang === 'bn' ? 'কারওয়ান বাজার (ঢাকা)' : 'Karwan Bazar (Dhaka)'}</div>
          <div className="text-lg font-bold text-gray-800">দর: ৳{marketB_Price}/kg</div>
          <div className="text-2xl font-extrabold text-forest-800">নিট লাভ: ৳{netReturnB.toLocaleString()}</div>
          <div className="text-xs text-gray-500">মোট বিক্রয়: ৳{revenueB.toLocaleString()} | খরচ: ৳{transportCostB}</div>
        </div>

        <div className="bg-forest-900 text-white p-6 rounded-2xl shadow-md space-y-2">
          <div className="text-xs text-agri-lightGreen font-semibold uppercase">{lang === 'bn' ? 'সিদ্ধান্ত ফলাফল' : 'Net Recommendation'}</div>
          <div className="text-2xl font-extrabold text-white">
            {netDiff > 0 ? `+৳${netDiff.toLocaleString()} বেশি লাভ` : `স্থানীয় মোকাম লাভজনক`}
          </div>
          <p className="text-xs text-gray-200 leading-relaxed">
            {netDiff > 0 
              ? (lang === 'bn' ? 'দূরবর্তী বাজারে অতিরিক্ত পরিবহন খরচ বাদ দিয়েও কারওয়ান বাজারে পাঠানো লাভজনক হতে পারে।' : 'Higher wholesale premium in Dhaka outweighs the BDT 3,500 freight.')
              : (lang === 'bn' ? 'অতিরিক্ত দূরত্বের পরিবহন খরচের কারণে স্থানীয় মোকামে বিক্রি করাই শ্রেয়।' : 'Local sale avoids excessive logistics overhead.')}
          </p>
        </div>
      </div>

      {/* CHART */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs">
        <h3 className="font-bold text-gray-900 text-base mb-4">
          {lang === 'bn' ? 'মোট আয়, পরিবহন খরচ ও নিট আয়ের গ্রাফিক্যাল তুলনা' : 'Gross Revenue vs Transport vs Net Return'}
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="name" stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: '11px' }} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Bar dataKey="grossRevenue" name={lang === 'bn' ? 'মোট বিক্রয় আয়' : 'Gross Revenue'} fill="#94a3b8" />
              <Bar dataKey="transportCost" name={lang === 'bn' ? 'পরিবহন খরচ' : 'Transport Cost'} fill="#f87171" />
              <Bar dataKey="netReturn" name={lang === 'bn' ? 'নিট রিটার্ন' : 'Net Return'} fill="#15803d" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};
