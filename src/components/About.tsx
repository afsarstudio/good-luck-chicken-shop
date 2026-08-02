import React from 'react';
import { Award, Clock, MapPin, CheckCircle, ShieldCheck, Phone, MessageCircle, User } from 'lucide-react';
import { BusinessDetails } from '../types';

interface AboutProps {
  business: BusinessDetails;
}

export const About: React.FC<AboutProps> = ({ business }) => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-[#111111] transition-colors duration-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Visual Imagery */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800">
              <img
                src="https://images.unsplash.com/photo-1604503468506-a8da13d82791?q=80&w=900&auto=format&fit=crop"
                alt="Rahmat Ali Good Luck Chicken Shop"
                width="900"
                height="500"
                loading="lazy"
                decoding="async"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              {/* Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white space-y-2">
                <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider">
                  <User className="w-4 h-4" /> Founder & Master Cutter
                </div>
                <h3 className="text-2xl font-black font-['Poppins']">{business.owner}</h3>
                <p className="text-xs text-zinc-300">
                  Personally inspecting every batch since 2015 at Lumbani Road, Naugarh.
                </p>
              </div>
            </div>

            {/* Floating Experience Badge */}
            <div className="absolute -bottom-6 -right-6 bg-[#C62828] text-white p-6 rounded-3xl shadow-2xl space-y-1 hidden sm:block border-4 border-white dark:border-zinc-900">
              <div className="text-3xl font-black font-['Poppins']">10+ YEARS</div>
              <div className="text-xs uppercase font-bold tracking-wider opacity-90">Of Freshness Trust</div>
            </div>
          </div>

          {/* Right Column - Narrative */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold text-[#C62828] bg-red-100 dark:bg-red-950/40 dark:text-red-400 uppercase tracking-widest">
              <Award className="w-4 h-4" /> About Good Luck Chicken Shop
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-900 dark:text-white uppercase font-['Poppins']">
              Siddharth Nagar's Most <span className="text-[#C62828]">Trusted Meat Shop</span>
            </h2>

            <p className="text-base text-zinc-600 dark:text-zinc-300 leading-relaxed font-light">
              <strong className="font-bold text-zinc-900 dark:text-white">GOOD LUCK CHICKEN SHOP</strong> has proudly served families and food businesses in Siddharth Nagar since <strong className="font-bold text-zinc-900 dark:text-white">2015</strong>. Founded by <strong className="font-bold text-amber-600 dark:text-amber-400">Rahmat Ali</strong>, our shop was built on a single unshakeable principle: <em className="italic">never compromise on freshness, honest weight, or hygiene.</em>
            </p>

            <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3">
              <h4 className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#C62828]" /> Our Morning 100KG Fresh Guarantee
              </h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Every single morning at 6:00 AM, nearly 100 kilograms of farm-raised healthy chicken arrives at our shop. It is freshly cut on demand and completely sold out by evening. We never store meat overnight or sell stale cold stock.
              </p>
            </div>

            {/* Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                '100% Daily Morning Fresh Batch',
                'Supplies Families, Hotels & Dhabas',
                'Custom Knife Cutting on Demand',
                'Fair Market Price & Precise Scale',
                'Hygienic Clean Water Washing',
                'Wholesale Expansion Coming Soon'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Address Banner */}
            <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 text-xs text-zinc-800 dark:text-zinc-200 space-y-1">
              <div className="font-bold text-[#C62828] flex items-center gap-1.5">
                <MapPin className="w-4 h-4" /> Shop Location:
              </div>
              <p>
                {business.address.street}, {business.address.landmark}, {business.address.area}, {business.address.city}, {business.address.state} - {business.address.pincode}
              </p>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`tel:${business.phone}`}
                className="px-6 py-3 bg-[#111111] dark:bg-zinc-800 text-white text-xs font-bold rounded-xl hover:bg-zinc-800 dark:hover:bg-zinc-700 transition-colors flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#C62828]" /> Call Rahmat Ali
              </a>
              <a
                href={`https://wa.me/${business.whatsapp}?text=Hello%20Rahmat%20Ali%20ji,%20I%20read%20about%20Good%20Luck%20Chicken%20Shop%20and%20want%20to%20order.`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-emerald-600 text-white text-xs font-bold rounded-xl hover:bg-emerald-500 transition-colors flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> Connect on WhatsApp
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
