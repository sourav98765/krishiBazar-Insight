import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout, ShieldCheck, Database, Award } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const Footer = () => {
  const { lang, t } = useLanguage();

  return (
    <footer className="bg-forest-950 text-gray-300 pt-12 pb-8 border-t-4 border-forest-600 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Col 1: Brand & Mission */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-forest-800 flex items-center justify-center text-agri-lightGreen">
                <Sprout className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                KrishiBazar <span className="text-agri-lightGreen">Insight</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 max-w-md leading-relaxed mb-4">
              {lang === 'bn' 
                ? 'বাংলাদেশের ক্ষুদ্র ও প্রান্তিক কৃষকদের বাজার সচেতনতা বৃদ্ধি এবং মেশিন লার্নিং পূর্বাভাসের মাধ্যমে ফসলের সঠিক বিক্রয়মূল্য নিশ্চিত করার একটি উন্মুক্ত গবেষণা ও প্রযুক্তিগত উদ্যোগ।'
                : 'An open agricultural research & intelligence platform empowering Bangladeshi smallholder farmers with verified prices, ML price forecasting, and data-driven selling decision support.'}
            </p>
            <div className="flex items-center space-x-2 text-xs text-forest-300">
              <ShieldCheck className="w-4 h-4 text-forest-400" />
              <span>Zero Fabricated Data Guarantee | Verified Provenance</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-3">
              {lang === 'bn' ? 'মডিউলসমূহ' : 'Key Modules'}
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/prices" className="hover:text-white transition-colors">{t('navPrices')}</Link></li>
              <li><Link to="/forecast" className="hover:text-white transition-colors">{t('navForecast')}</Link></li>
              <li><Link to="/comparison" className="hover:text-white transition-colors">{t('navComparison')}</Link></li>
              <li><Link to="/advisor" className="hover:text-white transition-colors">{t('navAdvisor')}</Link></li>
              <li><Link to="/dashboard" className="hover:text-white transition-colors">{t('navDashboard')}</Link></li>
            </ul>
          </div>

          {/* Col 3: Data Sources */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-3">
              {lang === 'bn' ? 'তথ্য উৎস ও গবেষণা' : 'Data Lineage'}
            </h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li className="flex items-center space-x-1.5">
                <Database className="w-3.5 h-3.5 text-forest-400" />
                <span>DAM (Dept. of Agricultural Marketing)</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <Database className="w-3.5 h-3.5 text-forest-400" />
                <span>AgriPriceBD (Mendeley Research Data)</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <Award className="w-3.5 h-3.5 text-forest-400" />
                <span>BBS Agricultural Statistics</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-forest-900 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500">
          <p>{t('footerCopyright')}</p>
          <div className="flex space-x-4 mt-2 sm:mt-0">
            <Link to="/about" className="hover:underline">{t('navAbout')}</Link>
            <span>•</span>
            <span>Version 1.0.0 (Production 2026)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
