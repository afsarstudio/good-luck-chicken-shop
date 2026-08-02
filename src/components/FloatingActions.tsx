import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, ArrowUp } from 'lucide-react';
import { BusinessDetails } from '../types';

interface FloatingActionsProps {
  business: BusinessDetails;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ business }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappUrl = `https://wa.me/${business.whatsapp}?text=Hello%20Rahmat%20Ali%20ji,%20I%20want%20to%20order%20fresh%20chicken%20from%20Good%20Luck%20Chicken%20Shop.`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
      {/* Scroll to top */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          aria-label="Scroll back to top of page"
          className="p-3 rounded-full bg-zinc-800 text-white hover:bg-[#C62828] shadow-xl transition-all cursor-pointer border border-zinc-700"
          title="Scroll To Top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Floating Call Button */}
      <a
        href={`tel:${business.phone}`}
        aria-label="Call Good Luck Chicken Shop"
        className="flex items-center gap-2 px-4 py-3 rounded-full bg-[#111111] text-white hover:bg-zinc-800 shadow-xl transition-all border border-zinc-700 hover:scale-105 active:scale-95"
        title="Call Now"
      >
        <Phone className="w-5 h-5 text-[#C62828]" />
        <span className="text-xs font-bold hidden sm:inline">Call Shop</span>
      </a>

      {/* Floating WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order fresh chicken on WhatsApp"
        className="relative flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 text-white hover:bg-emerald-500 shadow-2xl transition-all hover:scale-105 active:scale-95 group"
        title="Order on WhatsApp"
      >
        <span className="absolute -inset-1 rounded-full bg-emerald-500 opacity-40 group-hover:opacity-75 blur animate-pulse pointer-events-none" />
        <MessageCircle className="w-5 h-5 relative z-10" />
        <span className="text-xs font-bold relative z-10 hidden sm:inline">WhatsApp Order</span>
      </a>
    </div>
  );
};
