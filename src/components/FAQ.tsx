import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Sparkles } from 'lucide-react';
import { FAQItem } from '../types';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqData: FAQItem[] = [
    {
      category: 'Quality & Freshness',
      question: 'How do you guarantee 100% fresh chicken every single day?',
      answer: 'Nearly 100 kilograms of live healthy poultry arrives at Good Luck Chicken Shop every morning at 6:00 AM. It is dressed, cleaned, and freshly cut throughout the day. We completely sell out our daily stock and never carry over old or frozen meat.'
    },
    {
      category: 'Working Hours',
      question: 'What are the shop opening hours and working days?',
      answer: 'We are open 365 days a year from 6:00 AM to 10:00 PM every day (Monday to Sunday). For early morning party orders or hotel supply, you can pre-book on WhatsApp or call Rahmat Ali at +91 8604230358.'
    },
    {
      category: 'Custom Cutting',
      question: 'Can I request custom cuts like Biryani Cut, Keema, or Boneless Breast?',
      answer: 'Yes! Rahmat Ali and our expert team perform precision knife cuts according to your dish requirement — Curry Cut, Tikka Cubes, Boneless Breast Fillet, Winglets, Drumsticks, and fresh Minced Keema.'
    },
    {
      category: 'Delivery & Orders',
      question: 'Is home delivery available in Siddharth Nagar and Naugarh?',
      answer: 'Yes, we provide fast local express home delivery across Naugarh, Lumbani Road, Vridha Ashram vicinity, and Siddharth Nagar town. You can place your order directly via WhatsApp or Call.'
    },
    {
      category: 'Bulk & B2B',
      question: 'Do you supply to restaurants, marriage lawns, and caterers?',
      answer: 'Yes, we supply bulk fresh chicken daily to multiple leading hotels, dhabas, and caterers in Siddharth Nagar. We offer discounted wholesale rates and guaranteed on-time morning delivery.'
    },
    {
      category: 'Hygiene & Halal',
      question: 'What hygiene standards do you follow at Good Luck Chicken Shop?',
      answer: 'Our dressing area is sanitized continuously. All meat is thoroughly washed in clean running mineral water, drained properly, and packed in food-grade, odor-free sealed bags.'
    }
  ];

  return (
    <section id="faq" className="py-20 bg-[#F7F7F7] dark:bg-[#111111] transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold text-[#C62828] bg-red-100 dark:bg-red-950/40 dark:text-red-400 uppercase tracking-widest">
            <HelpCircle className="w-4 h-4" /> Frequently Asked Questions
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-900 dark:text-white uppercase font-['Poppins']">
            Got Questions? <span className="text-[#C62828]">We Have Answers</span>
          </h2>
          <p className="text-base text-zinc-600 dark:text-zinc-400">
            Everything you need to know about our daily fresh chicken, prices, and delivery.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqData.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-sm transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-base text-zinc-900 dark:text-white font-['Poppins'] cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-full bg-red-50 dark:bg-red-950/40 text-[#C62828] flex items-center justify-center text-xs shrink-0 font-mono">
                      Q{idx + 1}
                    </span>
                    <span>{item.question}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-zinc-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#C62828]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-0 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed font-['Inter'] border-t border-zinc-100 dark:border-zinc-800/60 mt-1">
                    <p className="pt-3">{item.answer}</p>
                    <div className="mt-3 text-[11px] font-semibold text-[#C62828] flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" /> Category: {item.category}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
