import React from 'react';
import {
  Sparkles,
  ShieldCheck,
  Scale,
  Scissors,
  Truck,
  Building2,
  UtensilsCrossed,
  PackageCheck,
  Clock,
  HeartHandshake
} from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const highlights = [
    {
      icon: Sparkles,
      title: 'Fresh Daily Cutting',
      subtitle: '6 AM MORNING ARRIVAL',
      description: '100 kg of farm-fresh poultry arrives every morning at 6 AM and is dressed and sold on the same day.',
      highlight: true
    },
    {
      icon: HeartHandshake,
      title: 'Trusted Since 2015',
      subtitle: '10+ YEARS IN NAUGARH',
      description: 'Founded by Rahmat Ali in Purani Naugarh, providing honest weights and unmatched local reputation.',
      highlight: false
    },
    {
      icon: Scale,
      title: 'Zero Cold Storage',
      subtitle: 'PURE FRESHNESS',
      description: 'Zero frozen or leftover meat. Our daily inventory turnover guarantees maximum tenderness and natural flavor.',
      highlight: false
    },
    {
      icon: Scissors,
      title: 'Precision Craft Cutting',
      subtitle: 'CUSTOM CHEF CUTS',
      description: 'Customized knife work — Curry Cut, Boneless Cubes, Breast Fillets, Drumsticks, and Keema.',
      highlight: false
    },
    {
      icon: Truck,
      title: 'Express Regional Delivery',
      subtitle: 'HYGIENICALLY SEALED',
      description: 'Packed fresh and delivered directly to your doorstep in Siddharth Nagar & Naugarh.',
      highlight: false
    },
    {
      icon: UtensilsCrossed,
      title: 'Restaurant & B2B Supply',
      subtitle: 'WHOLESALE PARTNERSHIP',
      description: 'Reliable daily supply for leading hotels, restaurants, marriage halls, and event caterers.',
      highlight: true
    },
    {
      icon: Building2,
      title: 'Event & Bulk Orders',
      subtitle: 'CATERING READY',
      description: 'Special wholesale rates and scheduled morning preparations for large weddings and family functions.',
      highlight: false
    },
    {
      icon: PackageCheck,
      title: 'Mineral Water Wash',
      subtitle: 'TRIPLE WASHED',
      description: 'Washed in clean water, drained, and sealed in clean food-grade moisture-proof packaging.',
      highlight: false
    }
  ];

  return (
    <section id="why-choose-us" className="py-28 bg-[#0D0D0D] text-white transition-colors duration-300 font-['Poppins']">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-[0.2em] bg-[#C62828]/20 border border-[#C62828]/40 text-[#C62828]">
            <ShieldCheck className="w-3.5 h-3.5" /> THE GOOD LUCK STANDARD
          </div>
          
          <h2 className="text-5xl sm:text-7xl font-black tracking-tighter leading-[0.88] uppercase text-white">
            UNCOMPROMISING <br />
            <span className="text-[#C62828]">QUALITY & HYGIENE.</span>
          </h2>
          
          <p className="text-base sm:text-lg text-white/60 font-light leading-relaxed max-w-2xl">
            For over a decade, families and top restaurants across Siddharth Nagar have trusted our daily fresh morning poultry processing.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                className={`group relative p-8 rounded-3xl border transition-all duration-300 flex flex-col justify-between ${
                  item.highlight
                    ? 'bg-[#C62828] text-white border-red-500/40 shadow-2xl shadow-red-950/40'
                    : 'bg-white/5 text-white border-white/10 hover:border-white/20 hover:bg-white/10'
                }`}
              >
                <div className="space-y-5">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                    item.highlight ? 'bg-black/30 text-white' : 'bg-white/10 text-[#C62828]'
                  }`}>
                    <IconComp className="w-6 h-6" />
                  </div>

                  <div>
                    <span className={`text-[10px] font-black uppercase tracking-[0.2em] block mb-1 ${
                      item.highlight ? 'text-white/80' : 'text-amber-400'
                    }`}>
                      {item.subtitle}
                    </span>
                    <h3 className="text-xl font-black uppercase tracking-tight">
                      {item.title}
                    </h3>
                  </div>

                  <p className={`text-xs font-light leading-relaxed ${
                    item.highlight ? 'text-white/90' : 'text-white/60'
                  }`}>
                    {item.description}
                  </p>
                </div>

                <div className={`pt-6 mt-6 border-t text-[10px] font-extrabold uppercase tracking-widest flex items-center gap-1 ${
                  item.highlight ? 'border-white/20 text-white' : 'border-white/10 text-[#C62828]'
                }`}>
                  <span>Guaranteed Fresh</span> →
                </div>
              </div>
            );
          })}
        </div>

        {/* Banner Promise Box */}
        <div className="mt-16 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-[#111111] text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 border border-white/10">
          <div className="space-y-3">
            <div className="text-amber-400 text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#C62828]" /> DAILY MORNING ROUTINE
            </div>
            <h3 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">
              100 KG Fresh Supply Arrives At 6:00 AM
            </h3>
            <p className="text-sm text-white/60 max-w-xl font-light leading-relaxed">
              Cut fresh and sold on the exact same day. Zero overnight cold storage. Pure, juicy, hygienic poultry for your family or culinary business.
            </p>
          </div>
          <a
            href="https://wa.me/918604230358?text=Hello%20Rahmat%20Ali%20ji,%20I%20want%20to%20book%20a%20fresh%20chicken%20order."
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black uppercase tracking-widest text-xs rounded-full shadow-2xl transition-all"
          >
            WhatsApp Order Now
          </a>
        </div>

      </div>
    </section>
  );
};

