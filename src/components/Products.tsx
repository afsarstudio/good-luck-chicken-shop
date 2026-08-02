import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Phone,
  MessageCircle,
  Sparkles,
  ShoppingBag,
  CheckCircle,
  Search,
  Flame,
  Plus,
  Minus,
  Copy,
  Check,
  Share2
} from 'lucide-react';
import { Product, BusinessDetails } from '../types';

interface ProductsProps {
  products: Product[];
  business: BusinessDetails;
  onOpenAIChefWithCut: (cutName: string) => void;
}

export const Products: React.FC<ProductsProps> = ({
  products,
  business,
  onOpenAIChefWithCut
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Per-product state for quantity & cutting preferences
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [cuttingPrefs, setCuttingPrefs] = useState<Record<string, string>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Track updated price IDs for pulse effect
  const [updatedPriceIds, setUpdatedPriceIds] = useState<Record<string, boolean>>({});
  const prevPricesRef = useRef<Record<string, number>>({});

  useEffect(() => {
    const updated: Record<string, boolean> = {};
    let hasChanges = false;

    products.forEach((p) => {
      if (prevPricesRef.current[p.id] !== undefined && prevPricesRef.current[p.id] !== p.pricePerKg) {
        updated[p.id] = true;
        hasChanges = true;
      }
      prevPricesRef.current[p.id] = p.pricePerKg;
    });

    if (hasChanges) {
      setUpdatedPriceIds(updated);
      const timer = setTimeout(() => {
        setUpdatedPriceIds({});
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [products]);

  const categories = ['All', 'Fresh Cut', 'Special Cut', 'Organs'];

  const getQuantity = (id: string) => quantities[id] ?? 1;
  const getCuttingPref = (id: string) => cuttingPrefs[id] ?? 'Standard Curry Cut';

  const setQuantity = (id: string, qty: number) => {
    const validQty = Math.max(0.25, Math.min(20, Math.round(qty * 4) / 4)); // round to nearest 0.25kg
    setQuantities((prev) => ({ ...prev, [id]: validQty }));
  };

  const setCuttingPref = (id: string, pref: string) => {
    setCuttingPrefs((prev) => ({ ...prev, [id]: pref }));
  };

  const generateDeepLinkText = (prod: Product) => {
    const qty = getQuantity(prod.id);
    const pref = getCuttingPref(prod.id);
    const total = Math.round(qty * prod.pricePerKg);

    return `Hello Rahmat Ali ji! I want to order fresh chicken from Good Luck Chicken Shop:
📌 *Product:* ${prod.name} (${prod.hindiName})
⚖️ *Quantity:* ${qty} ${prod.unit}
💰 *Rate:* ₹${prod.pricePerKg}/${prod.unit}
💵 *Total Estimated Amount:* ₹${total}
🔪 *Cutting Preference:* ${pref}
📍 *Location:* Siddharth Nagar (Please confirm availability & delivery time)`;
  };

  const generateDeepLinkUrl = (prod: Product) => {
    const text = generateDeepLinkText(prod);
    return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;
  };

  const handleCopyLink = (prod: Product) => {
    const text = generateDeepLinkText(prod);
    navigator.clipboard.writeText(text);
    setCopiedId(prod.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const filteredProducts = products.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.hindiName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const presetQuantities = [0.5, 1, 1.5, 2, 3, 5];
  const cuttingOptions = [
    'Standard Curry Cut',
    'Small Pieces Cut',
    'Biryani Large Cut',
    'Skinless Cleaned',
    'Boneless Slices'
  ];

  return (
    <section id="products" className="py-24 bg-[#111111] text-white transition-colors duration-300 font-['Poppins']">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header - Bold Typography Design Theme */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between mb-16 gap-8">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-[0.2em] bg-[#C62828]/20 border border-[#C62828]/40 text-[#C62828]">
              <ShoppingBag className="w-3.5 h-3.5" /> Fresh Daily Rates & Direct WhatsApp Ordering
            </div>
            
            <h2 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.88] uppercase text-white">
              FRESH <span className="text-[#C62828]">DAILY</span> <br />
              CUTS & RATES.
            </h2>
            
            <p className="text-base sm:text-lg text-white/60 font-light leading-relaxed max-w-2xl">
              Select your required quantity and cutting preference below to generate a pre-filled WhatsApp order deep-link sent directly to owner Rahmat Ali.
            </p>
          </div>

          {/* Today's Market Price Info Notice */}
          <div className="p-6 rounded-3xl bg-white/5 border border-white/10 text-xs font-medium space-y-2 shrink-0 max-w-xs">
            <div className="font-extrabold uppercase tracking-widest flex items-center gap-2 text-amber-400 text-sm">
              <Flame className="w-4 h-4 text-[#C62828]" /> LIVE MORNING RATES
            </div>
            <p className="text-white/70 leading-relaxed">
              Cut fresh on order right in front of you. 100% transparent weighing with zero wastage.
            </p>
          </div>
        </div>

        {/* Filters & Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-12 pb-6 border-b border-white/10">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-widest transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#C62828] text-white shadow-lg shadow-red-900/40'
                    : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              aria-label="Search chicken cuts"
              placeholder="Search cut, curry, boneless..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 rounded-full text-xs bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-[#C62828] placeholder:text-white/40 font-medium"
            />
          </div>

        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((prod) => {
            const currentQty = getQuantity(prod.id);
            const currentPref = getCuttingPref(prod.id);
            const estimatedTotal = Math.round(currentQty * prod.pricePerKg);
            const whatsappDeepLink = generateDeepLinkUrl(prod);

            return (
              <div
                key={prod.id}
                className="group rounded-3xl bg-zinc-900/90 border border-white/10 overflow-hidden shadow-2xl hover:border-white/20 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Image Container */}
                  <div className="relative h-56 overflow-hidden bg-zinc-950">
                    <img
                      src={prod.image}
                      alt={`Fresh ${prod.name} at Good Luck Chicken Shop`}
                      width="400"
                      height="224"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-black/60 opacity-90" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="px-3 py-1 bg-black/80 backdrop-blur-md text-amber-300 text-[10px] font-extrabold uppercase tracking-wider rounded-full border border-white/10">
                        {prod.category}
                      </span>
                    </div>

                    <div className="absolute top-3 right-3">
                      <span
                        className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1 ${
                          prod.isAvailable
                            ? 'bg-emerald-600 text-white shadow-md'
                            : 'bg-rose-600 text-white'
                        }`}
                      >
                        <CheckCircle className="w-3 h-3" />
                        {prod.isAvailable ? 'In Stock' : 'Sold Out'}
                      </span>
                    </div>

                    {/* Price Banner */}
                    <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] uppercase tracking-widest text-white/50 font-extrabold block">
                            Market Rate
                          </span>
                          {updatedPriceIds[prod.id] && (
                            <motion.span
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-emerald-500 text-black tracking-wider animate-pulse"
                            >
                              UPDATED
                            </motion.span>
                          )}
                        </div>
                        <motion.div
                          key={prod.pricePerKg}
                          initial={{ scale: 1.15, opacity: 0.7 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ type: 'spring', stiffness: 350, damping: 22 }}
                          className={`text-2xl font-black transition-colors duration-500 ${
                            updatedPriceIds[prod.id] ? 'text-emerald-400' : 'text-amber-400'
                          }`}
                        >
                          ₹ {prod.pricePerKg} <span className="text-xs font-normal text-white/70">/ {prod.unit}</span>
                        </motion.div>
                      </div>
                      
                      <button
                        onClick={() => onOpenAIChefWithCut(prod.name)}
                        className="p-2.5 rounded-xl bg-amber-500/90 hover:bg-amber-400 text-black transition-colors"
                        title="Get AI Chef Recipe for this cut"
                      >
                        <Sparkles className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Body Text */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-xl font-black text-white uppercase tracking-tight leading-tight">
                        {prod.name}
                      </h3>
                      <p className="text-xs font-bold text-[#C62828] mt-0.5">
                        {prod.hindiName}
                      </p>
                    </div>

                    <p className="text-xs text-white/60 font-light leading-relaxed">
                      {prod.description}
                    </p>

                    {/* Deep Link Customizer Box */}
                    <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-3">
                      <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider text-amber-400">
                        <span>1. Select Quantity ({prod.unit})</span>
                        <span className="text-white font-mono text-xs">Total: ₹{estimatedTotal}</span>
                      </div>

                      {/* Quantity Preset Pills */}
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {presetQuantities.map((q) => (
                          <button
                            key={q}
                            onClick={() => setQuantity(prod.id, q)}
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                              currentQty === q
                                ? 'bg-[#C62828] text-white'
                                : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/5'
                            }`}
                          >
                            {q} {prod.unit}
                          </button>
                        ))}
                      </div>

                      {/* Plus / Minus Counter */}
                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setQuantity(prod.id, currentQty - 0.5)}
                            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                            title="Decrease 0.5 kg"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-mono font-bold w-12 text-center text-white">
                            {currentQty} {prod.unit}
                          </span>
                          <button
                            onClick={() => setQuantity(prod.id, currentQty + 0.5)}
                            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                            title="Increase 0.5 kg"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-[10px] text-white/40 font-mono">₹{prod.pricePerKg} × {currentQty}</span>
                      </div>

                      {/* Cutting Preference Selector */}
                      <div className="pt-2 border-t border-white/10 space-y-1.5">
                        <label className="text-[10px] font-extrabold uppercase tracking-wider text-white/60 block">
                          2. Cutting Style:
                        </label>
                        <select
                          value={currentPref}
                          onChange={(e) => setCuttingPref(prod.id, e.target.value)}
                          className="w-full px-3 py-1.5 rounded-xl text-xs bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:ring-1 focus:ring-[#C62828] font-medium"
                        >
                          {cuttingOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Bottom Action Buttons with WhatsApp Deep Link */}
                <div className="p-6 pt-0 space-y-2">
                  <a
                    href={whatsappDeepLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-2xl text-xs font-black uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-xl shadow-emerald-900/30 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Order {currentQty} {prod.unit} on WhatsApp (₹{estimatedTotal})</span>
                  </a>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleCopyLink(prod)}
                      className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 transition-colors"
                      title="Copy Deep-Link Order Details"
                    >
                      {copiedId === prod.id ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" /> Copied Text
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" /> Copy Order Text
                        </>
                      )}
                    </button>

                    <a
                      href={`tel:${business.phone}`}
                      className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 transition-colors"
                    >
                      <Phone className="w-3 h-3 text-[#C62828]" /> Call Owner
                    </a>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Wholesale Bulk Call Box - Bold Theme */}
        <div className="mt-20 p-8 sm:p-12 rounded-3xl bg-white/5 border border-white/10 text-white flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3">
            <span className="px-3.5 py-1 bg-[#C62828] text-white text-[10px] font-black rounded-full uppercase tracking-[0.2em]">
              B2B & Bulk Discounts
            </span>
            <h3 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">
              Supplying Hotels, Marriage Lawns & Caterers
            </h3>
            <p className="text-sm text-white/60 max-w-xl font-light leading-relaxed">
              Planning a party or managing a hotel in Siddharth Nagar? Get special bulk wholesale pricing and daily scheduled delivery directly from Rahmat Ali.
            </p>
          </div>
          <a
            href={`tel:${business.phone}`}
            className="shrink-0 px-8 py-4 bg-[#C62828] hover:bg-red-700 text-white font-black uppercase tracking-widest text-xs rounded-full shadow-2xl transition-all"
          >
            Call Rahmat Ali: +91 8604230358
          </a>
        </div>

      </div>
    </section>
  );
};

