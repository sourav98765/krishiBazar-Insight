import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { 
  Sprout, 
  TrendingUp, 
  BarChart2, 
  Scale, 
  Calculator, 
  UserCheck, 
  Menu, 
  X, 
  Globe 
} from 'lucide-react';

export const Navbar = () => {
  const { lang, toggleLang, t } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: '/', label: t('navHome'), icon: Sprout },
    { to: '/prices', label: t('navPrices'), icon: TrendingUp },
    { to: '/forecast', label: t('navForecast'), icon: BarChart2 },
    { to: '/comparison', label: t('navComparison'), icon: Scale },
    { to: '/advisor', label: t('navAdvisor'), icon: Calculator },
    { to: '/dashboard', label: t('navDashboard'), icon: UserCheck },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-forest-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-xl bg-forest-700 flex items-center justify-center text-white shadow-md">
              <Sprout className="w-6 h-6 text-agri-lightGreen" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-forest-900 block leading-tight">
                KrishiBazar <span className="text-forest-600 font-extrabold">Insight</span>
              </span>
              <span className="text-[11px] text-gray-500 font-medium block">
                {lang === 'bn' ? 'কৃষি বাজার ইনসাইট' : 'Smart Selling & Price Intelligence'}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive(link.to)
                      ? 'bg-forest-50 text-forest-800 font-semibold'
                      : 'text-gray-600 hover:text-forest-700 hover:bg-forest-50/50'
                  }`}
                >
                  <Icon className="w-4 h-4 mr-1.5 opacity-80" />
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions: Language Switch & Auth */}
          <div className="hidden md:flex items-center space-x-3">
            <button
              onClick={toggleLang}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-full border border-forest-200 text-xs font-semibold text-forest-800 bg-forest-50/60 hover:bg-forest-100 transition-colors"
              title="Switch Language / ভাষা পরিবর্তন"
            >
              <Globe className="w-3.5 h-3.5 text-forest-600" />
              <span>{t('bilingualToggle')}</span>
            </button>

            <Link
              to="/login"
              className="px-4 py-2 rounded-lg text-sm font-semibold bg-forest-700 hover:bg-forest-800 text-white shadow-sm transition-all"
            >
              {t('navLogin')}
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={toggleLang}
              className="px-2.5 py-1 rounded-full border border-forest-200 text-xs font-semibold text-forest-800 bg-forest-50"
            >
              {t('bilingualToggle')}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-gray-600 hover:text-forest-700 hover:bg-forest-50 focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-forest-100 bg-white px-4 pt-2 pb-4 space-y-1 shadow-lg">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center px-3 py-2.5 rounded-lg text-base font-medium ${
                  isActive(link.to)
                    ? 'bg-forest-50 text-forest-800 font-bold'
                    : 'text-gray-700 hover:bg-forest-50'
                }`}
              >
                <Icon className="w-5 h-5 mr-3 text-forest-600" />
                {link.label}
              </Link>
            );
          })}
          <div className="pt-3 border-t border-gray-100 flex flex-col space-y-2">
            <Link
              to="/login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-center px-4 py-2.5 rounded-lg text-sm font-semibold bg-forest-700 text-white"
            >
              {t('navLogin')}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
