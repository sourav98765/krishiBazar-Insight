import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { HomePage } from './pages/HomePage';
import { MarketPricesPage } from './pages/MarketPricesPage';
import { PricePredictionPage } from './pages/PricePredictionPage';
import { MarketComparisonPage } from './pages/MarketComparisonPage';
import { SmartSellingAdvisorPage } from './pages/SmartSellingAdvisorPage';
import { AboutPage } from './pages/AboutPage';
import { FarmerDashboardPage } from './pages/FarmerDashboardPage';
import { LoginPage } from './pages/LoginPage';

export function App() {
  return (
    <div className="flex flex-col min-h-screen bg-agri-bg">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/prices" element={<MarketPricesPage />} />
          <Route path="/forecast" element={<PricePredictionPage />} />
          <Route path="/comparison" element={<MarketComparisonPage />} />
          <Route path="/advisor" element={<SmartSellingAdvisorPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/dashboard" element={<FarmerDashboardPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<LoginPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
