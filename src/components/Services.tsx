import React from 'react';
import {
  Scissors,
  PackageCheck,
  Truck,
  Building,
  Utensils,
  Clock,
  Sparkles,
  Layers,
  ArrowRight
} from 'lucide-react';
import { BusinessDetails } from '../types';

interface ServicesProps {
  business: BusinessDetails;
}

export const Services: React.FC<ServicesProps> = ({ business }) => {
  const serviceList = [
    {
      title: 'Precision Fresh Cutting',
      subtitle: 'Custom Thickness & Piece Size',
      description: 'Hand-carved according to your precise recipe requirement — Biryani Cut, Curry Cut, Boneless Cubes, or Keema.',
      icon: Scissors,
      tag: 'ON DEMAND'
    },
    {
      title: 'Moisture Sealed Packing',
      subtitle: 'Clean & Odorless Transport',
      description: 'Triple-washed in clean mineral water, thoroughly drained, and packed in food-grade leak-proof bags.',
      icon: PackageCheck,
      tag: 'SANITIZED'
    },
    {
      title: 'Express Regional Delivery',
      subtitle: 'Naugarh & Siddharth Nagar Area',
      description: 'Get fresh morning-cut chicken delivered right to your kitchen door before cooking time.',
      icon: Truck,
      tag: 'FAST LOCAL'
    },
    {
      title: 'Bulk & Party Catering',
      subtitle: 'Parties, Weddings & Celebrations',
      description: 'Special early morning preparation of 20kg to 100kg+ with guaranteed weight accuracy and discounted party rates.',
      icon: Building,
      tag: 'PARTY RATE'
    },
    {
      title: 'Restaurant Supply Partner',
      subtitle: 'Daily Contract Supply',
      description: 'Serving leading dhabas and fine dining restaurants with daily scheduled delivery at wholesale market rates.',
      icon: Utensils,
      tag: 'B2B PARTNER'
    },
    {
      title: 'Hotel & Lawn Supply',
      subtitle: 'High Volume Operations',
      description: 'Dedicated bulk meat supply for hotels and marriage lawns near Lumbani Road and Naugarh bypass.',
      icon: Clock,
      tag: 'BULK SUPPLY'
    },
    {
      title: 'Poultry Distribution',
      subtitle: 'Regional Expansion Plan',
      description: 'Upcoming expansion to wholesale live chicken and dressed meat distribution across Eastern UP districts.',
      icon: Layers,
      tag: 'EXPANSION PHASE',
      isComingSoon: true
    }
  ];

  return (
    <section id="services" className="py-28 bg-[#09090B] text-white transition-colors duration-300 font-['Poppins']">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-[0.2em] bg-[#C62828]/20 border border-[#C62828]/40 text-[#C62828]">
            <Sparkles className="w-3.5 h-3.5" /> FULL SPECTRUM SERVICES
          </div>
          
          <h2 className="text-5xl sm:text-7xl font-black tracking-tighter leading-[0.88] uppercase text-white">
            COMPREHENSIVE <br />
            <span className="text-[#C62828]">POULTRY SERVICES.</span>
          </h2>
          
          <p className="text-base sm:text-lg text-white/60 font-light leading-relaxed max-w-2xl">
            From household retail cuts to massive hotel supply, Good Luck Chicken Shop handles every order with precision, speed, and hygiene.
          </p>
        </div>

        {/* Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceList.map((service, idx) => {
            const IconComp = service.icon;
            return (
              <div
                key={idx}
                className={`relative p-8 rounded-3xl bg-zinc-900/80 border border-white/10 shadow-2xl hover:border-white/20 transition-all duration-300 flex flex-col justify-between group ${
                  service.isComingSoon ? 'opacity-80 border-dashed border-white/20' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-[#C62828]">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        service.isComingSoon
                          ? 'bg-amber-400 text-black animate-pulse'
                          : 'bg-white/10 text-white/80'
                      }`}
                    >
                      {service.tag}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black uppercase tracking-tight text-white group-hover:text-[#C62828] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs font-bold text-amber-400 uppercase tracking-wider mt-1 mb-3">
                    {service.subtitle}
                  </p>
                  <p className="text-xs text-white/60 font-light leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-white/40">
                    {service.isComingSoon ? 'Up Next' : 'Active Daily'}
                  </span>
                  <a
                    href={`tel:${business.phone}`}
                    className="text-xs font-black uppercase tracking-wider text-[#C62828] flex items-center gap-1.5 group-hover:translate-x-1 transition-transform"
                  >
                    <span>Inquire</span> <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

