import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Sprout, Lock, Mail, User } from 'lucide-react';

export const LoginPage = () => {
  const { lang } = useLanguage();
  const [isRegister, setIsRegister] = useState(false);

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-3xl border border-gray-200 shadow-lg p-8 space-y-6">
        
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-forest-50 text-forest-700 rounded-2xl flex items-center justify-center mx-auto">
            <Sprout className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-bold text-forest-950">
            {isRegister 
              ? (lang === 'bn' ? 'নতুন একাউন্ট খুলুন' : 'Create an Account') 
              : (lang === 'bn' ? 'কৃষি বাজারে লগইন করুন' : 'Login to KrishiBazar')}
          </h2>
          <p className="text-xs text-gray-500">
            {lang === 'bn' ? 'কৃষক ও গবেষকদের জন্য সুরক্ষিত পোর্টাল' : 'Secure portal for farmers, visitors & researchers'}
          </p>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          {isRegister && (
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {lang === 'bn' ? 'আপনার নাম' : 'Full Name'}
              </label>
              <div className="relative flex items-center">
                <User className="w-4 h-4 text-gray-400 absolute left-3" />
                <input 
                  type="text" 
                  placeholder={lang === 'bn' ? 'রহিম মিয়া' : 'e.g. Rahim Mia'}
                  className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-forest-600 outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              {lang === 'bn' ? 'ইমেইল বা মোবাইল নম্বর' : 'Email or Mobile Number'}
            </label>
            <div className="relative flex items-center">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3" />
              <input 
                type="text" 
                placeholder="user@krishibazar.bd"
                className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-forest-600 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              {lang === 'bn' ? 'পাসওয়ার্ড' : 'Password'}
            </label>
            <div className="relative flex items-center">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3" />
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-forest-600 outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-forest-700 hover:bg-forest-800 text-white font-bold text-sm shadow-md transition-all"
          >
            {isRegister 
              ? (lang === 'bn' ? 'নিবন্ধন সম্পন্ন করুন' : 'Register') 
              : (lang === 'bn' ? 'প্রবেশ করুন' : 'Sign In')}
          </button>
        </form>

        <div className="text-center pt-2 border-t border-gray-100 text-xs text-gray-600">
          <button 
            type="button" 
            onClick={() => setIsRegister(!isRegister)}
            className="text-forest-700 font-bold hover:underline"
          >
            {isRegister 
              ? (lang === 'bn' ? 'ইতিমধ্যে একাউন্ট আছে? লগইন করুন' : 'Already have an account? Sign In')
              : (lang === 'bn' ? 'নতুন ব্যবহারকারী? একাউন্ট তৈরি করুন' : "Don't have an account? Register")}
          </button>
        </div>

      </div>
    </div>
  );
};
