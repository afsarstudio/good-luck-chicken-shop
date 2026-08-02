import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X, Shield, Clock, Sparkles, Sun, Moon } from 'lucide-react';
import { Logo } from './Logo';
import { ShopStatus, BusinessDetails } from '../types';

interface NavbarProps {
  status: ShopStatus;
  business: BusinessDetails;
  onOpenAdmin: () => void;
  onOpenAIChef: () => void;
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Navbar: React.FC<NavbarProps> = ({
  status,
  business,
  onOpenAdmin,
  onOpenAIChef,
  darkMode,
  setDarkMode
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Products', href: '#products' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' }
  ];

  const whatsappUrl = `https://wa.me/${business.whatsapp}?text=Hello%20Rahmat%20Ali%20ji,%20I%20want%20to%20inquire%20about%20fresh%20chicken%20prices%20and%20home%20delivery.`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? darkMode
            ? 'bg-[#111111]/90 backdrop-blur-md shadow-xl border-b border-zinc-800 py-3'
            : 'bg-white/90 backdrop-blur-md shadow-lg border-b border-zinc-200 py-3'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-4 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="group flex items-center">
            <Logo
              variant={isScrolled ? (darkMode ? 'light' : 'full-color') : 'light'}
              size="md"
            />
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-semibold transition-colors duration-200 hover:text-[#C62828] ${
                  isScrolled
                    ? darkMode
                      ? 'text-zinc-200'
                      : 'text-zinc-800'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden xl:flex items-center gap-3">
            {/* Live Open/Closed Pill */}
            <div
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                status.isOpen
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                  : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/30'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full animate-pulse ${
                  status.isOpen ? 'bg-emerald-500' : 'bg-rose-500'
                }`}
              ></span>
              <Clock className="w-3.5 h-3.5" />
              <span>{status.isOpen ? 'OPEN NOW' : 'CLOSED'}</span>
            </div>

            {/* AI Chef Helper Button */}
            <button
              onClick={onOpenAIChef}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-300 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-700/50 transition-all cursor-pointer shadow-sm"
              title="Ask AI Chef for Cut & Recipe Advice"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 animate-spin-slow" />
              <span>AI Recipe Assistant</span>
            </button>

            {/* Dark / Light Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle Dark and Light Theme Mode"
              className={`p-2 rounded-full transition-all ${
                isScrolled
                  ? darkMode
                    ? 'bg-zinc-800 text-amber-400 hover:bg-zinc-700'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
              title="Toggle Dark/Light Mode"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Call Button */}
            <a
              href={`tel:${business.phone}`}
              aria-label="Call shop owner Rahmat Ali"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold bg-[#111111] text-white hover:bg-zinc-800 dark:bg-zinc-800 dark:hover:bg-zinc-700 transition-all shadow-md"
            >
              <Phone className="w-3.5 h-3.5 text-[#C62828]" />
              <span>Call</span>
            </a>

            {/* WhatsApp Button */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Order fresh chicken on WhatsApp"
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition-all shadow-md hover:shadow-emerald-600/30"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>

            {/* Admin Key */}
            <button
              onClick={onOpenAdmin}
              aria-label="Open Admin Login Portal"
              className={`p-2 rounded-lg transition-colors ${
                isScrolled
                  ? darkMode
                    ? 'text-zinc-400 hover:text-white'
                    : 'text-zinc-500 hover:text-zinc-900'
                  : 'text-white/70 hover:text-white'
              }`}
              title="Admin Portal"
            >
              <Shield className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle Theme Mode"
              className="p-2 rounded-full bg-white/10 text-white"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Mobile Navigation Menu"
              className={`p-2.5 rounded-lg ${
                isScrolled
                  ? darkMode
                    ? 'bg-zinc-800 text-white'
                    : 'bg-zinc-100 text-zinc-900'
                  : 'bg-black/40 text-white'
              }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className={`lg:hidden border-b transition-all ${
            darkMode ? 'bg-zinc-950 border-zinc-800 text-white' : 'bg-white border-zinc-200 text-zinc-900'
          }`}
        >
          <div className="px-4 pt-3 pb-6 space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    status.isOpen ? 'bg-emerald-500' : 'bg-rose-500'
                  }`}
                ></span>
                <span className="text-xs font-bold uppercase">
                  Status: {status.isOpen ? 'Open Now (6 AM - 10 PM)' : 'Closed'}
                </span>
              </div>
              <button
                onClick={onOpenAIChef}
                className="text-xs font-bold px-2.5 py-1 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-full flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3" />
                AI Recipe
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm font-semibold hover:bg-[#C62828]/10 hover:text-[#C62828] transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="pt-3 grid grid-cols-2 gap-2">
              <a
                href={`tel:${business.phone}`}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-[#111111] text-white dark:bg-zinc-800"
              >
                <Phone className="w-4 h-4 text-[#C62828]" />
                Call Now
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 text-white"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>

            <div className="pt-2 flex items-center justify-between text-xs text-zinc-500">
              <span>Admin Portal</span>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdmin();
                }}
                className="p-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-lg text-zinc-800 dark:text-zinc-200 font-medium flex items-center gap-1"
              >
                <Shield className="w-3.5 h-3.5 text-[#C62828]" /> Login
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
