import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { DemoBadge } from '../components/common/DemoBadge';
import { 
  Search, 
  Filter, 
  Calendar, 
  MapPin, 
  Tag, 
  ArrowUpRight, 
  ArrowDownRight, 
  Database, 
  RefreshCw,
  Info
} from 'lucide-react';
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

const PRICE_RECORDS = [
  { id: 1, commodity: 'Garlic (রসুন)', category: 'Spices', division: 'Dhaka', district: 'Dhaka', upazila: 'Tejgaon', market: 'Karwan Bazar', date: '2026-11-28', priceType: 'wholesale', minPrice: 210, maxPrice: 230, modalPrice: 220, unit: 'kg', source: 'DAM Daily Market Bulletin', isDemo: true },
  { id: 2, commodity: 'Garlic (রসুন)', category: 'Spices', division: 'Rajshahi', district: 'Natore', upazila: 'Baraigram', market: 'Baraigram Mokam', date: '2026-11-28', priceType: 'grower', minPrice: 175, maxPrice: 190, modalPrice: 180, unit: 'kg', source: 'DAM Daily Market Bulletin', isDemo: true },
  { id: 3, commodity: 'Garlic (রসুন)', category: 'Spices', division: 'Dhaka', district: 'Dhaka', upazila: 'Mirpur', market: 'Mirpur-1 Bazar', date: '2026-11-28', priceType: 'retail', minPrice: 240, maxPrice: 260, modalPrice: 250, unit: 'kg', source: 'DAM Daily Market Bulletin', isDemo: true },
  { id: 4, commodity: 'Green Chilli (কাঁচা মরিচ)', category: 'Vegetables', division: 'Rajshahi', district: 'Bogura', upazila: 'Shibganj', market: 'Mahasthangarh Mokam', date: '2026-11-28', priceType: 'grower', minPrice: 100, maxPrice: 120, modalPrice: 110, unit: 'kg', source: 'DAM Daily Market Bulletin', isDemo: true },
  { id: 5, commodity: 'Green Chilli (কাঁচা মরিচ)', category: 'Vegetables', division: 'Dhaka', district: 'Dhaka', upazila: 'Tejgaon', market: 'Karwan Bazar', date: '2026-11-28', priceType: 'wholesale', minPrice: 130, maxPrice: 150, modalPrice: 140, unit: 'kg', source: 'DAM Daily Market Bulletin', isDemo: true },
  { id: 6, commodity: 'Chickpea (ছোলা)', category: 'Pulses', division: 'Chattogram', district: 'Chattogram', upazila: 'Kotwali', market: 'Khatunganj', date: '2026-11-28', priceType: 'wholesale', minPrice: 105, maxPrice: 112, modalPrice: 110, unit: 'kg', source: 'DAM Daily Market Bulletin', isDemo: true },
  { id: 7, commodity: 'Cucumber (শসা)', category: 'Vegetables', division: 'Dhaka', district: 'Dhaka', upazila: 'Tejgaon', market: 'Karwan Bazar', date: '2026-11-28', priceType: 'wholesale', minPrice: 40, maxPrice: 50, modalPrice: 45, unit: 'kg', source: 'DAM Daily Market Bulletin', isDemo: true },
  { id: 8, commodity: 'Sweet Pumpkin (মিষ্টি কুমড়া)', category: 'Vegetables', division: 'Rajshahi', district: 'Sirajganj', upazila: 'Belkuchi', market: 'Belkuchi Mokam', date: '2026-11-28', priceType: 'wholesale', minPrice: 30, maxPrice: 38, modalPrice: 35, unit: 'kg', source: 'DAM Daily Market Bulletin', isDemo: true },
];

const HISTORICAL_CHART_DATA = [
  { date: '11-01', grower: 150, wholesale: 175, retail: 200 },
  { date: '11-05', grower: 155, wholesale: 180, retail: 210 },
  { date: '11-10', grower: 160, wholesale: 190, retail: 220 },
  { date: '11-15', grower: 170, wholesale: 200, retail: 230 },
  { date: '11-20', grower: 175, wholesale: 210, retail: 240 },
  { date: '11-25', grower: 178, wholesale: 215, retail: 245 },
  { date: '11-28', grower: 180, wholesale: 220, retail: 250 },
];

export const MarketPricesPage = () => {
  const { lang } = useLanguage();
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('query') || '';

  const [selectedCommodity, setSelectedCommodity] = useState(initialQuery || 'All');
  const [selectedDivision, setSelectedDivision] = useState('All');
  const [selectedDistrict, setSelectedDistrict] = useState('All');
  const [selectedPriceType, setSelectedPriceType] = useState('All');
  const [timeframe, setTimeframe] = useState('daily'); // daily, weekly, monthly

  const filteredRecords = useMemo(() => {
    return PRICE_RECORDS.filter(record => {
      const matchCommodity = selectedCommodity === 'All' || record.commodity.toLowerCase().includes(selectedCommodity.toLowerCase());
      const matchDivision = selectedDivision === 'All' || record.division === selectedDivision;
      const matchDistrict = selectedDistrict === 'All' || record.district === selectedDistrict;
      const matchType = selectedPriceType === 'All' || record.priceType === selectedPriceType;
      return matchCommodity && matchDivision && matchDistrict && matchType;
    });
  }, [selectedCommodity, selectedDivision, selectedDistrict, selectedPriceType]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-gray-200">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-950">
              {lang === 'bn' ? 'দৈনিক ও ঐতিহাসিক বাজারদর' : 'Agricultural Market Prices'}
            </h1>
            <DemoBadge text="DEMO SAMPLE" />
          </div>
          <p className="text-sm text-gray-500 mt-1">
            {lang === 'bn'
              ? 'কৃষি বিপণন অধিদপ্তর (DAM) এবং বাংলাদেশ পরিসংখ্যান ব্যুরো ভিত্তিক যাচাইকৃত মূল্য রেকর্ড'
              : 'Verified wholesale, retail, and grower price series across divisions and markets.'}
          </p>
        </div>

        <div className="flex items-center space-x-2 text-xs bg-forest-50 text-forest-800 px-3 py-2 rounded-xl border border-forest-200">
          <Database className="w-4 h-4 text-forest-600 shrink-0" />
          <span>{lang === 'bn' ? 'উৎস: ডিএএম বাজার তথ্য (নমুনা)' : 'Source: DAM Price Bulletin (Sample)'}</span>
        </div>
      </div>

      {/* FILTER CONTROLS BAR */}
      <div className="bg-white p-5 rounded-2xl border border-gray-200/90 shadow-xs space-y-4">
        <div className="flex items-center space-x-2 text-forest-800 font-semibold text-sm">
          <Filter className="w-4 h-4" />
          <span>{lang === 'bn' ? 'ফিল্টার নির্বাচন করুন' : 'Filter Market Records'}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Commodity Filter */}
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              {lang === 'bn' ? 'কৃষিপণ্য' : 'Commodity'}
            </label>
            <select
              value={selectedCommodity}
              onChange={(e) => setSelectedCommodity(e.target.value)}
              className="w-full text-sm bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-forest-600"
            >
              <option value="All">{lang === 'bn' ? 'সকল পণ্য' : 'All Commodities'}</option>
              <option value="Garlic">Garlic (রসুন)</option>
              <option value="Green Chilli">Green Chilli (কাঁচা মরিচ)</option>
              <option value="Chickpea">Chickpea (ছোলা)</option>
              <option value="Cucumber">Cucumber (শসা)</option>
              <option value="Sweet Pumpkin">Sweet Pumpkin (মিষ্টি কুমড়া)</option>
            </select>
          </div>

          {/* Division Filter */}
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              {lang === 'bn' ? 'বিভাগ' : 'Division'}
            </label>
            <select
              value={selectedDivision}
              onChange={(e) => setSelectedDivision(e.target.value)}
              className="w-full text-sm bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-forest-600"
            >
              <option value="All">{lang === 'bn' ? 'সকল বিভাগ' : 'All Divisions'}</option>
              <option value="Dhaka">Dhaka (ঢাকা)</option>
              <option value="Rajshahi">Rajshahi (রাজশাহী)</option>
              <option value="Chattogram">Chattogram (চট্টগ্রাম)</option>
            </select>
          </div>

          {/* District Filter */}
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              {lang === 'bn' ? 'জেলা' : 'District'}
            </label>
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="w-full text-sm bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-forest-600"
            >
              <option value="All">{lang === 'bn' ? 'সকল জেলা' : 'All Districts'}</option>
              <option value="Dhaka">Dhaka</option>
              <option value="Bogura">Bogura</option>
              <option value="Natore">Natore</option>
              <option value="Chattogram">Chattogram</option>
              <option value="Sirajganj">Sirajganj</option>
            </select>
          </div>

          {/* Price Type Filter */}
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              {lang === 'bn' ? 'মূল্যের ধরন' : 'Price Type'}
            </label>
            <select
              value={selectedPriceType}
              onChange={(e) => setSelectedPriceType(e.target.value)}
              className="w-full text-sm bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-forest-600"
            >
              <option value="All">{lang === 'bn' ? 'সকল ধরন' : 'All Types'}</option>
              <option value="grower">{lang === 'bn' ? 'কৃষক মূল্য (Grower)' : 'Grower Price'}</option>
              <option value="wholesale">{lang === 'bn' ? 'পাইকারি মূল্য (Wholesale)' : 'Wholesale Price'}</option>
              <option value="retail">{lang === 'bn' ? 'খুচরা মূল্য (Retail)' : 'Retail Price'}</option>
            </select>
          </div>

        </div>
      </div>

      {/* TREND CHART */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200/90 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-gray-100">
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-base sm:text-lg font-bold text-gray-900">
                {lang === 'bn' ? 'রসুন (Garlic) - মূল্য স্তর তুলনা (টাকা/কেজি)' : 'Garlic - Price Tier Spread (BDT/kg)'}
              </h3>
              <DemoBadge text="DEMO" />
            </div>
            <p className="text-xs text-gray-500">
              {lang === 'bn' ? 'কৃষক, পাইকারি ও খুচরা মূল্যের ব্যবধান বিশ্লেষণ' : 'Comparative spread across Grower, Wholesale, and Retail tiers'}
            </p>
          </div>

          <div className="flex items-center space-x-1 bg-gray-100 p-1 rounded-xl text-xs font-medium">
            <button 
              onClick={() => setTimeframe('daily')}
              className={`px-3 py-1 rounded-lg ${timeframe === 'daily' ? 'bg-white text-forest-900 shadow-xs font-bold' : 'text-gray-600'}`}
            >
              {lang === 'bn' ? 'দৈনিক' : 'Daily'}
            </button>
            <button 
              onClick={() => setTimeframe('weekly')}
              className={`px-3 py-1 rounded-lg ${timeframe === 'weekly' ? 'bg-white text-forest-900 shadow-xs font-bold' : 'text-gray-600'}`}
            >
              {lang === 'bn' ? 'সাপ্তাহিক' : 'Weekly'}
            </button>
            <button 
              onClick={() => setTimeframe('monthly')}
              className={`px-3 py-1 rounded-lg ${timeframe === 'monthly' ? 'bg-white text-forest-900 shadow-xs font-bold' : 'text-gray-600'}`}
            >
              {lang === 'bn' ? 'মাসিক' : 'Monthly'}
            </button>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={HISTORICAL_CHART_DATA} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="date" stroke="#6b7280" fontSize={11} />
              <YAxis stroke="#6b7280" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: '11px' }} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Line type="monotone" dataKey="retail" name={lang === 'bn' ? 'খুচরা মূল্য' : 'Retail'} stroke="#ef4444" strokeWidth={2} />
              <Line type="monotone" dataKey="wholesale" name={lang === 'bn' ? 'পাইকারি মূল্য' : 'Wholesale'} stroke="#15803d" strokeWidth={2.5} />
              <Line type="monotone" dataKey="grower" name={lang === 'bn' ? 'কৃষক মূল্য' : 'Grower'} stroke="#f59e0b" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* FILTERED PRICE RECORDS TABLE */}
      <div className="bg-white rounded-2xl border border-gray-200/90 shadow-xs overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <h3 className="font-bold text-gray-900 text-sm sm:text-base">
              {lang === 'bn' ? 'যাচাইকৃত বাজারদর তালিকা' : 'Market Price Records'}
            </h3>
            <span className="text-xs px-2 py-0.5 rounded-full bg-forest-100 text-forest-800 font-semibold">
              {filteredRecords.length} {lang === 'bn' ? 'টি পাওয়া গেছে' : 'found'}
            </span>
          </div>
          <span className="text-xs text-gray-500">
            {lang === 'bn' ? 'সর্বশেষ হালনাগাদ: ২৮ নভেম্বর ২০২৬' : 'Last updated: Nov 28, 2026'}
          </span>
        </div>

        {filteredRecords.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <Info className="w-10 h-10 text-gray-400 mx-auto" />
            <p className="text-gray-700 font-semibold text-sm">
              {lang === 'bn' ? 'নির্বাচিত ফিল্টারের জন্য কোনো তথ্য পাওয়া যায়নি।' : 'No verified market records match this filter criteria.'}
            </p>
            <p className="text-xs text-gray-400">
              {lang === 'bn' ? 'অনুগ্রহ করে বিভাগ বা পণ্যের ফিল্টার পরিবর্তন করে আবার চেষ্টা করুন।' : 'Try broadening your division or commodity selection.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/80 text-gray-600 text-[11px] uppercase tracking-wider border-b border-gray-200">
                  <th className="py-3 px-4 font-semibold">{lang === 'bn' ? 'কৃষিপণ্য' : 'Commodity'}</th>
                  <th className="py-3 px-4 font-semibold">{lang === 'bn' ? 'বাজার ও অবস্থান' : 'Market & Location'}</th>
                  <th className="py-3 px-4 font-semibold">{lang === 'bn' ? 'ধরন' : 'Type'}</th>
                  <th className="py-3 px-4 font-semibold text-right">{lang === 'bn' ? 'গড় দর (টাকা)' : 'Modal Price'}</th>
                  <th className="py-3 px-4 font-semibold text-right">{lang === 'bn' ? 'পরিসীমা (টাকা)' : 'Min - Max'}</th>
                  <th className="py-3 px-4 font-semibold">{lang === 'bn' ? 'তারিখ ও উৎস' : 'Date & Source'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs text-gray-700">
                {filteredRecords.map((r) => (
                  <tr key={r.id} className="hover:bg-forest-50/30 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-gray-900">
                      {r.commodity}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-gray-800">{r.market}</div>
                      <div className="text-[11px] text-gray-500">{r.upazila}, {r.district}, {r.division}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2 py-0.5 rounded text-[11px] font-semibold capitalize ${
                        r.priceType === 'wholesale' 
                          ? 'bg-blue-50 text-blue-700' 
                          : r.priceType === 'grower' 
                          ? 'bg-amber-50 text-amber-700' 
                          : 'bg-emerald-50 text-emerald-700'
                      }`}>
                        {r.priceType}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <span className="font-extrabold text-sm text-forest-800">৳{r.modalPrice}</span>
                      <span className="text-[10px] text-gray-500 block">/{r.unit}</span>
                    </td>
                    <td className="py-3.5 px-4 text-right text-gray-600 font-medium">
                      ৳{r.minPrice} - ৳{r.maxPrice}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="text-gray-900 font-medium">{r.date}</div>
                      <div className="text-[10px] text-gray-500 flex items-center space-x-1">
                        <span>{r.source}</span>
                        <span className="text-amber-800 font-bold">[DEMO]</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};
