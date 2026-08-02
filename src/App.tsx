import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Products } from './components/Products';
import { Services } from './components/Services';
import { Statistics } from './components/Statistics';
import { About } from './components/About';
import { Gallery } from './components/Gallery';
import { Reviews } from './components/Reviews';
import { FAQ } from './components/FAQ';
import { BrandApplications } from './components/BrandApplications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { SchemaOrg } from './components/SchemaOrg';
import { AIChefModal } from './components/AIChefModal';
import { AdminDashboard } from './components/AdminDashboard';
import { ShopData, Review } from './types';
import { defaultShopData } from './data/defaultShopData';

export default function App() {
  const [shopData, setShopData] = useState<ShopData>(() => {
    try {
      const saved = localStorage.getItem('good_luck_shop_data');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.business && parsed.products) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Could not read shop data from localStorage', e);
    }
    return defaultShopData;
  });
  const [darkMode, setDarkMode] = useState(true);

  // Modals state
  const [adminOpen, setAdminOpen] = useState(false);
  const [aiChefOpen, setAiChefOpen] = useState(false);
  const [prefilledCut, setPrefilledCut] = useState('');

  // Persist updates to localStorage
  const updateShopData = (newData: ShopData) => {
    setShopData(newData);
    try {
      localStorage.setItem('good_luck_shop_data', JSON.stringify(newData));
    } catch (e) {
      console.warn('Could not save shop data to localStorage', e);
    }
  };

  const handleOpenAIChefWithCut = (cutName: string) => {
    setPrefilledCut(cutName);
    setAiChefOpen(true);
  };

  const handleReviewSubmitted = (newReview: Review) => {
    if (shopData) {
      const updated = {
        ...shopData,
        reviews: [newReview, ...shopData.reviews]
      };
      updateShopData(updated);
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark bg-[#111111]' : 'bg-[#F7F7F7]'}`}>
      <SchemaOrg business={shopData.business} status={shopData.status} />

      {/* Sticky Glass Navbar */}
      <Navbar
        status={shopData.status}
        business={shopData.business}
        onOpenAdmin={() => setAdminOpen(true)}
        onOpenAIChef={() => setAiChefOpen(true)}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Main Sections */}
      <main>
        <Hero
          status={shopData.status}
          business={shopData.business}
          banner={shopData.banner}
          onOpenAIChef={() => setAiChefOpen(true)}
        />

        <WhyChooseUs />

        <Products
          products={shopData.products}
          business={shopData.business}
          onOpenAIChefWithCut={handleOpenAIChefWithCut}
        />

        <Services business={shopData.business} />

        <Statistics />

        <About business={shopData.business} />

        <Gallery gallery={shopData.gallery} />

        <Reviews
          reviews={shopData.reviews}
          onReviewSubmitted={handleReviewSubmitted}
        />

        <FAQ />

        {/* Brand Applications Showcase */}
        <BrandApplications />

        <Contact business={shopData.business} status={shopData.status} />
      </main>

      {/* Footer */}
      <Footer
        business={shopData.business}
        status={shopData.status}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      {/* Floating Action Triggers */}
      <FloatingActions business={shopData.business} />

      {/* Modals */}
      <AIChefModal
        isOpen={aiChefOpen}
        onClose={() => setAiChefOpen(false)}
        prefilledCut={prefilledCut}
        whatsappNumber={shopData.business.whatsapp}
      />

      <AdminDashboard
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        shopData={shopData}
        onDataUpdated={(updated) => updateShopData(updated)}
      />
    </div>
  );
}
