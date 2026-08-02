import React from 'react';
import { Phone, MessageCircle, Mail, MapPin, Clock, ShieldCheck, Heart } from 'lucide-react';
import { Logo } from './Logo';
import { BusinessDetails, ShopStatus } from '../types';

interface FooterProps {
  business: BusinessDetails;
  status: ShopStatus;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ business, status, onOpenAdmin }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B0B0B] text-white pt-16 pb-8 border-t border-zinc-900 font-['Poppins']">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-zinc-900">
          
          {/* Col 1: Brand Info (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="light" size="lg" />
            <p className="text-xs text-zinc-400 leading-relaxed font-['Inter'] font-light">
              GOOD LUCK CHICKEN SHOP has proudly served families, restaurants, hotels, and caterers in Siddharth Nagar since 2015. 100kg fresh poultry arrives every morning at 6 AM, freshly dressed and sold on the same day under the personal care of owner Rahmat Ali.
            </p>
            <div className="flex items-center gap-2 pt-2 text-xs font-semibold text-emerald-400">
              <ShieldCheck className="w-4 h-4" /> 100% Hygienic Fresh Meat Guaranteed
            </div>
          </div>

          {/* Col 2: Working Hours & Status (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-400">
              Working Hours
            </h4>
            <div className="space-y-2 text-xs text-zinc-300">
              <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/80 border border-zinc-800">
                <span className="flex items-center gap-1.5 font-medium">
                  <Clock className="w-3.5 h-3.5 text-[#C62828]" /> Every Day:
                </span>
                <span className="font-bold text-white">6:00 AM - 10:00 PM</span>
              </div>
              <p className="text-[11px] text-zinc-500">
                Fresh daily morning supply arrives at 6:00 AM sharp.
              </p>
            </div>
          </div>

          {/* Col 3: Navigation Links (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-400">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-zinc-400">
              {['Home', 'About', 'Products', 'Services', 'Gallery', 'Reviews', 'FAQ', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="hover:text-white hover:underline transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Address & Phone (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-400">
              Contact Us
            </h4>
            <ul className="space-y-3 text-xs text-zinc-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C62828] shrink-0 mt-0.5" />
                <span>
                  {business.address.street}, {business.address.landmark}, {business.address.area}, {business.address.city}, UP
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C62828] shrink-0" />
                <a href={`tel:${business.phone}`} className="hover:text-amber-400 font-bold">
                  {business.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                <a
                  href={`https://wa.me/${business.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 font-bold"
                >
                  WhatsApp: +91 8604230358
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <a href={`mailto:${business.email}`} className="hover:text-blue-300">
                  {business.email}
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <div>
            © {currentYear} <strong className="text-zinc-300 font-bold">GOOD LUCK CHICKEN SHOP</strong>. All Rights Reserved. Fresh Chicken Since 2015.
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[11px]">Siddharth Nagar, Uttar Pradesh</span>
            <button
              onClick={onOpenAdmin}
              className="text-zinc-600 hover:text-amber-400 transition-colors text-[11px] underline"
            >
              Admin Portal
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
