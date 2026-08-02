import React from 'react';
import { Phone, MessageCircle, ArrowDown, ShieldCheck, Truck, Sparkles, Award, MapPin } from 'lucide-react';
import { ShopStatus, BusinessDetails, BannerAnnouncement } from '../types';

interface HeroProps {
  status: ShopStatus;
  business: BusinessDetails;
  banner: BannerAnnouncement;
  onOpenAIChef: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  status,
  business,
  banner,
  onOpenAIChef
}) => {
  const whatsappUrl = `https://wa.me/${business.whatsapp}?text=Hello%20Rahmat%20Ali%20ji,%20I%20want%20to%20order%20fresh%20chicken%20from%20Good%20Luck%20Chicken%20Shop.`;

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-between pt-24 pb-12 overflow-hidden bg-[#111111] text-white">
      {/* Background Image with Parallax / Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1587593810167-a84920ea0781?q=80&w=1920&auto=format&fit=crop"
          alt="Fresh Chicken Display at Good Luck Chicken Shop"
          width="1920"
          height="1080"
          loading="eager"
          // @ts-ignore
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-center scale-105 filter brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-black/70" />
      </div>

      {/* Top Banner Announcement if Active */}
      {banner.active && (
        <div className="relative z-20 max-w-7xl mx-auto px-4 w-full mt-4">
          <div className="bg-[#C62828]/90 backdrop-blur-md text-white px-4 py-2.5 rounded-2xl shadow-xl flex items-center justify-between text-xs sm:text-sm font-medium border border-red-500/30">
            <div className="flex items-center gap-2 overflow-hidden">
              <span className="shrink-0 px-2 py-0.5 bg-white text-[#C62828] font-black rounded-md text-[10px] uppercase">
                Notice
              </span>
              <p className="truncate">{banner.text}</p>
            </div>
            <button
              onClick={onOpenAIChef}
              className="shrink-0 ml-3 underline hover:text-amber-200 text-xs font-bold flex items-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5" /> AI Chef
            </button>
          </div>
        </div>
      )}

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-auto w-full pt-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Top Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest bg-[#C62828] text-white shadow-lg shadow-red-900/40">
                <Award className="w-3.5 h-3.5" /> Trusted Since 2015
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/10 backdrop-blur-md text-zinc-200 border border-white/20">
                <MapPin className="w-3.5 h-3.5 text-rose-400" /> Siddharth Nagar, UP
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> 100% Hygienic Cutting
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-6xl sm:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.85] uppercase text-white font-['Poppins']">
              FRESH <br />
              <span className="text-[#C62828]">HYGIENIC</span> <br />
              POULTRY.
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-zinc-300 max-w-2xl font-light leading-relaxed">
              Serving premium quality, farm-fresh, hygienic chicken daily in <strong className="text-white font-semibold">Siddharth Nagar</strong> since <strong className="text-white font-semibold">2015</strong>. Under the personal care of owner <strong className="text-amber-400 font-semibold">Rahmat Ali</strong>.
            </p>

            {/* Key Highlight Metrics Bar */}
            <div className="grid grid-cols-3 gap-4 pt-2 pb-2 border-y border-white/10 max-w-xl">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-amber-400 font-['Poppins']">100 KG</div>
                <div className="text-xs text-zinc-400 uppercase tracking-wider font-medium">Daily Fresh Cut</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white font-['Poppins']">10+ Yrs</div>
                <div className="text-xs text-zinc-400 uppercase tracking-wider font-medium">Local Trust</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-['Poppins']">6 AM - 10 PM</div>
                <div className="text-xs text-zinc-400 uppercase tracking-wider font-medium">Same Day Supply</div>
              </div>
            </div>

            {/* Call to Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-7 py-4 rounded-xl text-base font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl shadow-emerald-900/30 hover:scale-[1.02] active:scale-95 transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Order on WhatsApp</span>
              </a>

              <a
                href={`tel:${business.phone}`}
                className="inline-flex items-center gap-3 px-7 py-4 rounded-xl text-base font-bold bg-[#C62828] hover:bg-red-700 text-white shadow-xl shadow-red-900/30 hover:scale-[1.02] active:scale-95 transition-all"
              >
                <Phone className="w-5 h-5" />
                <span>Call Now: +91 8604230358</span>
              </a>
            </div>

            {/* Quick Address Footer */}
            <div className="text-xs text-zinc-400 flex items-center gap-2 pt-1">
              <MapPin className="w-4 h-4 text-red-500 shrink-0" />
              <span>{business.address.street}, {business.address.landmark}, {business.address.area}, {business.address.city}</span>
            </div>

          </div>

          {/* Right Floating Card Showcase */}
          <div className="lg:col-span-5 relative hidden lg:block">
            <div className="relative mx-auto max-w-md">
              {/* Main Glass Card */}
              <div className="p-6 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl space-y-5 text-white">
                
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#C62828] flex items-center justify-center font-black text-xl text-white shadow-lg">
                      GL
                    </div>
                    <div>
                      <h3 className="font-bold text-lg leading-tight">GOOD LUCK CHICKEN</h3>
                      <p className="text-xs text-amber-300">Fresh Morning Batch</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-xs font-bold border border-emerald-500/30">
                    Live Rates Active
                  </span>
                </div>

                {/* Today's Special Cutting Highlight */}
                <div className="space-y-3">
                  <div className="text-xs uppercase tracking-wider text-zinc-400 font-bold">Popular Today</div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-2xl bg-black/40 border border-white/10">
                      <div className="text-xs text-zinc-300">Curry Cut</div>
                      <div className="text-lg font-black text-amber-400">₹ 240 / kg</div>
                      <div className="text-[10px] text-emerald-400">Bone-in Medium</div>
                    </div>
                    <div className="p-3 rounded-2xl bg-black/40 border border-white/10">
                      <div className="text-xs text-zinc-300">Boneless</div>
                      <div className="text-lg font-black text-amber-400">₹ 320 / kg</div>
                      <div className="text-[10px] text-emerald-400">100% Lean</div>
                    </div>
                  </div>
                </div>

                {/* Express Guarantee */}
                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-[#C62828]/40 to-amber-900/40 border border-red-500/30 flex items-center gap-3">
                  <Truck className="w-8 h-8 text-amber-300 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-white">Local Express Home Delivery</div>
                    <div className="text-[11px] text-zinc-300">Restaurants, Hotels & Families in Naugarh area</div>
                  </div>
                </div>

                {/* Owner Tag */}
                <div className="text-center text-xs text-zinc-400 pt-1">
                  Managed & Verified by <span className="text-white font-bold">{business.owner}</span>
                </div>

              </div>

              {/* Decorative Glow */}
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-red-600/30 rounded-full filter blur-3xl pointer-events-none"></div>
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-amber-500/20 rounded-full filter blur-3xl pointer-events-none"></div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="relative z-10 flex justify-center pt-4">
        <a
          href="#why-choose-us"
          className="flex flex-col items-center gap-1 text-xs text-zinc-400 hover:text-white transition-colors"
        >
          <span>Scroll To Explore</span>
          <ArrowDown className="w-4 h-4 animate-bounce text-[#C62828]" />
        </a>
      </div>
    </section>
  );
};
