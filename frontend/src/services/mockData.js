// Sample verified catalog of initial project commodities
export const SAMPLE_COMMODITIES = [
  {
    id: 1,
    name: 'Garlic (রসুন)',
    category: 'Spices',
    unit: 'kg',
    latestPrice: 220,
    prevPrice: 210,
    trend: '+4.7%',
    isUp: true,
    market: 'Karwan Bazar, Dhaka',
    date: '2026-11-28',
    source: 'DAM Daily Market Bulletin',
    isDemo: true
  },
  {
    id: 2,
    name: 'Green Chilli (কাঁচা মরিচ)',
    category: 'Vegetables',
    unit: 'kg',
    latestPrice: 140,
    prevPrice: 165,
    trend: '-15.1%',
    isUp: false,
    market: 'Mahasthangarh Mokam, Bogura',
    date: '2026-11-28',
    source: 'DAM Daily Market Bulletin',
    isDemo: true
  },
  {
    id: 3,
    name: 'Chickpea (ছোলা)',
    category: 'Pulses',
    unit: 'kg',
    latestPrice: 110,
    prevPrice: 108,
    trend: '+1.8%',
    isUp: true,
    market: 'Khatunganj, Chattogram',
    date: '2026-11-28',
    source: 'DAM Daily Market Bulletin',
    isDemo: true
  },
  {
    id: 4,
    name: 'Cucumber (শসা)',
    category: 'Vegetables',
    unit: 'kg',
    latestPrice: 45,
    prevPrice: 50,
    trend: '-10.0%',
    isUp: false,
    market: 'Karwan Bazar, Dhaka',
    date: '2026-11-28',
    source: 'DAM Daily Market Bulletin',
    isDemo: true
  },
  {
    id: 5,
    name: 'Sweet Pumpkin (মিষ্টি কুমড়া)',
    category: 'Vegetables',
    unit: 'kg',
    latestPrice: 35,
    prevPrice: 32,
    trend: '+9.3%',
    isUp: true,
    market: 'Belkuchi Mokam, Sirajganj',
    date: '2026-11-28',
    source: 'DAM Daily Market Bulletin',
    isDemo: true
  }
];

export const SAMPLE_TREND_SERIES = [
  { date: '11-22', garlic: 195, greenChilli: 180, chickpea: 105 },
  { date: '11-23', garlic: 200, greenChilli: 175, chickpea: 106 },
  { date: '11-24', garlic: 205, greenChilli: 160, chickpea: 107 },
  { date: '11-25', garlic: 210, greenChilli: 155, chickpea: 108 },
  { date: '11-26', garlic: 215, greenChilli: 150, chickpea: 108 },
  { date: '11-27', garlic: 210, greenChilli: 145, chickpea: 109 },
  { date: '11-28', garlic: 220, greenChilli: 140, chickpea: 110 },
];
