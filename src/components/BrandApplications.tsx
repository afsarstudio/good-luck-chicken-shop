import React, { useState } from 'react';
import { Shirt, ShoppingBag, CreditCard, FileText, Image as ImageIcon, LayoutGrid, Award } from 'lucide-react';
import { Logo } from './Logo';

export const BrandApplications: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'board' | 'packaging' | 'card' | 'apparel' | 'invoice'>('board');

  return (
    <section className="py-20 bg-[#111111] text-white overflow-hidden border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 uppercase tracking-widest">
            <Award className="w-4 h-4" /> Brand Identity & Mockups
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase font-['Poppins'] text-white">
            International Brand <span className="text-[#C62828]">Applications</span>
          </h2>
          <p className="text-base text-zinc-400 font-light">
            Designed for universal scalability across store signage, food-grade packaging, apparel, cards, and digital media.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-12">
          {[
            { id: 'board', label: 'Shop Sign Board', icon: LayoutGrid },
            { id: 'packaging', label: 'Food Packaging', icon: ShoppingBag },
            { id: 'card', label: 'Business Card', icon: CreditCard },
            { id: 'apparel', label: 'Apron & T-Shirt', icon: Shirt },
            { id: 'invoice', label: 'Official Invoice', icon: FileText }
          ].map((tab) => {
            const IconComp = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#C62828] text-white shadow-lg shadow-red-900/40'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                }`}
              >
                <IconComp className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Mockup Display Box */}
        <div className="max-w-4xl mx-auto p-8 sm:p-12 rounded-3xl bg-zinc-950 border border-zinc-800 shadow-2xl relative overflow-hidden">
          
          {/* Decorative Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

          {/* Tab 1: Shop Sign Board */}
          {activeTab === 'board' && (
            <div className="space-y-6 text-center">
              <div className="text-xs text-amber-400 uppercase tracking-widest font-bold">
                Main Store Signboard Preview (Lumbani Road, Naugarh)
              </div>
              <div className="p-8 sm:p-12 rounded-2xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border-4 border-[#C62828] shadow-2xl space-y-4 relative">
                <div className="absolute top-2 left-4 text-[10px] text-zinc-500 font-mono">BACKLIT ACRYLIC BOARD • 10 FT x 4 FT</div>
                <Logo variant="light" size="xl" />
                <div className="text-zinc-300 text-sm font-semibold tracking-widest pt-2">
                  FRESH & HYGIENIC CHICKEN DAILY • ESTD. 2015
                </div>
                <div className="text-xs text-amber-400 font-mono pt-2 border-t border-zinc-800 flex justify-between max-w-md mx-auto">
                  <span>PROP: RAHMAT ALI</span>
                  <span>PH: +91 8604230358</span>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Food Packaging */}
          {activeTab === 'packaging' && (
            <div className="space-y-6 text-center">
              <div className="text-xs text-emerald-400 uppercase tracking-widest font-bold">
                Eco Food-Grade Moisture Proof Carry Bag
              </div>
              <div className="max-w-sm mx-auto p-8 rounded-3xl bg-white text-zinc-900 shadow-2xl space-y-6 border border-zinc-200">
                <div className="w-12 h-2 bg-[#C62828] mx-auto rounded-full" />
                <Logo variant="full-color" size="lg" />
                <div className="space-y-1 text-xs text-zinc-600">
                  <p className="font-bold text-[#C62828]">100% FRESH DAILY CUTTING</p>
                  <p>Hygiene Sealed • Clean Wash Guaranteed</p>
                  <p className="text-[10px] text-zinc-400 pt-2">Lumbani Road, Near Vridha Ashram, Siddharth Nagar</p>
                </div>
                <div className="p-3 bg-zinc-100 rounded-xl text-[10px] font-mono text-zinc-700">
                  ORDER ON WHATSAPP: +91 8604230358
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Business Card */}
          {activeTab === 'card' && (
            <div className="space-y-6">
              <div className="text-xs text-blue-400 uppercase tracking-widest font-bold text-center">
                Executive Owner Business Card
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
                {/* Front */}
                <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 text-white space-y-4 shadow-xl flex flex-col justify-between h-48">
                  <Logo variant="light" size="sm" />
                  <div>
                    <h4 className="text-lg font-bold text-amber-400 font-['Poppins']">Rahmat Ali</h4>
                    <p className="text-xs text-zinc-400">Proprietor & Founder</p>
                  </div>
                </div>
                {/* Back */}
                <div className="p-6 rounded-2xl bg-[#C62828] text-white space-y-3 shadow-xl flex flex-col justify-between h-48">
                  <div className="text-xs font-bold uppercase tracking-widest text-amber-300">
                    GOOD LUCK CHICKEN SHOP
                  </div>
                  <div className="text-xs space-y-1 text-zinc-100 font-mono">
                    <p>📞 +91 8604230358</p>
                    <p>📧 afsarsdr4@gmail.com</p>
                    <p>📍 Lumbani Road, Naugarh</p>
                  </div>
                  <div className="text-[10px] text-zinc-200 border-t border-red-400/40 pt-1">
                    Fresh Daily Cutting Since 2015
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 4: Apron & Apparel */}
          {activeTab === 'apparel' && (
            <div className="space-y-6 text-center">
              <div className="text-xs text-purple-400 uppercase tracking-widest font-bold">
                Staff Apron & T-Shirt Crest Embroidery
              </div>
              <div className="p-8 rounded-3xl bg-zinc-900 border border-zinc-800 max-w-md mx-auto space-y-4">
                <div className="w-24 h-24 rounded-full bg-[#111111] border-2 border-[#C62828] mx-auto flex items-center justify-center p-2 shadow-xl">
                  <Logo variant="light" size="sm" showSubtext={false} />
                </div>
                <h4 className="text-sm font-bold text-white font-['Poppins']">Embroidered Staff Uniform Badge</h4>
                <p className="text-xs text-zinc-400">High contrast crimson red on deep black chef apron</p>
              </div>
            </div>
          )}

          {/* Tab 5: Invoice */}
          {activeTab === 'invoice' && (
            <div className="space-y-6 text-center">
              <div className="text-xs text-rose-400 uppercase tracking-widest font-bold">
                Official Bill Receipt & Invoice Branding
              </div>
              <div className="max-w-md mx-auto p-6 rounded-2xl bg-white text-zinc-900 text-left space-y-4 shadow-2xl text-xs font-mono">
                <div className="flex justify-between items-start border-b border-zinc-200 pb-3">
                  <div>
                    <h3 className="font-bold text-sm text-[#C62828]">GOOD LUCK CHICKEN SHOP</h3>
                    <p className="text-[10px] text-zinc-500">Lumbani Road, Naugarh, UP • Ph: 8604230358</p>
                  </div>
                  <span className="text-[10px] bg-zinc-100 p-1 rounded font-bold">INVOICE</span>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between font-bold text-zinc-800">
                    <span>ITEM (FRESH CUT)</span>
                    <span>QTY / AMOUNT</span>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <span>Curry Cut Chicken</span>
                    <span>2.0 KG @ ₹240 = ₹480</span>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <span>Chicken Boneless</span>
                    <span>1.0 KG @ ₹320 = ₹320</span>
                  </div>
                </div>
                <div className="border-t border-zinc-300 pt-2 flex justify-between font-bold text-sm text-[#C62828]">
                  <span>TOTAL PAID</span>
                  <span>₹ 800</span>
                </div>
                <div className="text-[9px] text-center text-zinc-400 pt-2">
                  Thank you for buying 100% fresh chicken from Rahmat Ali!
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
