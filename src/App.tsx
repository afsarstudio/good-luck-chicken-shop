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

export default function App() {
  const [shopData, setShopData] = useState<ShopData | null>(null);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  // Modals state
  const [adminOpen, setAdminOpen] = useState(false);
  const [aiChefOpen, setAiChefOpen] = useState(false);
  const [prefilledCut, setPrefilledCut] = useState('');

  useEffect(() => {
    fetchShopData();
  }, []);

  const fetchShopData = async () => {
    try {
      const res = await fetch('/api/shop-data');
      if (res.ok) {
        const data: ShopData = await res.json();
        setShopData(data);
      }
    } catch (err) {
      console.error('Error fetching shop data', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAIChefWithCut = (cutName: string) => {
    setPrefilledCut(cutName);
    setAiChefOpen(true);
  };

  const handleReviewSubmitted = (newReview: Review) => {
    if (shopData) {
      setShopData({
        ...shopData,
        reviews: [newReview, ...shopData.reviews]
      });
    }
  };

  if (loading || !shopData) {
    return (
      <div className="min-h-screen bg-[#111111] text-white flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 border-4 border-[#C62828] border-t-transparent rounded-full animate-spin"></div>
        <div className="text-sm font-bold tracking-widest uppercase font-['Poppins']">
          GOOD LUCK CHICKEN SHOP
        </div>
        <div className="text-xs text-zinc-500">Preparing Fresh Morning Stock...</div>
      </div>
    );
  }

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
        onDataUpdated={(updated) => setShopData(updated)}
      />
    </div>
  );
}
