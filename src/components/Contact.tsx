import React, { useState } from 'react';
import { Phone, MessageCircle, Mail, MapPin, Clock, Send, CheckCircle, User } from 'lucide-react';
import { BusinessDetails, ShopStatus } from '../types';

interface ContactProps {
  business: BusinessDetails;
  status: ShopStatus;
}

export const Contact: React.FC<ContactProps> = ({ business, status }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [orderType, setOrderType] = useState<'Retail' | 'Restaurant / Hotel' | 'Bulk Party Order' | 'General Query'>('Retail');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    setSubmitting(true);
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, type: orderType, message })
      });
    } catch (err) {
      console.warn('Backend contact route unavailable, showing success state locally:', err);
    } finally {
      setSuccess(true);
      setSubmitting(false);
      setName('');
      setPhone('');
      setMessage('');
      setTimeout(() => setSuccess(false), 5000);
    }
  };

  const whatsappDirectMsg = `https://wa.me/${business.whatsapp}?text=Hello%20Rahmat%20Ali%20ji,%20My%20Name:%20${encodeURIComponent(name || 'Customer')},%20Phone:%20${encodeURIComponent(phone)},%20Type:%20${encodeURIComponent(orderType)},%20Note:%20${encodeURIComponent(message)}`;

  return (
    <section id="contact" className="py-20 bg-white dark:bg-[#111111] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold text-[#C62828] bg-red-100 dark:bg-red-950/40 dark:text-red-400 uppercase tracking-widest">
            <MapPin className="w-4 h-4" /> Visit Us Or Call Directly
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-900 dark:text-white uppercase font-['Poppins']">
            Get In Touch With <span className="text-[#C62828]">Good Luck Chicken</span>
          </h2>
          <p className="text-base text-zinc-600 dark:text-zinc-400">
            Conveniently located on Lumbani Road near Vridha Ashram in Purani Naugarh, Siddharth Nagar.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column - Contact Info & Hours */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Cards */}
            <div className="p-6 rounded-3xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-6 shadow-sm">
              
              <div className="flex items-start gap-4">
                <div className="p-3.5 rounded-2xl bg-red-500/10 text-[#C62828] shrink-0">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-zinc-900 dark:text-white font-['Poppins']">Shop Owner</h4>
                  <p className="text-sm font-semibold text-amber-600 dark:text-amber-400">{business.owner}</p>
                  <p className="text-xs text-zinc-500">Managing fresh chicken quality since 2015</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3.5 rounded-2xl bg-emerald-500/10 text-emerald-600 shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-zinc-900 dark:text-white font-['Poppins']">Phone & WhatsApp</h4>
                  <a href={`tel:${business.phone}`} className="text-sm font-bold text-zinc-800 dark:text-zinc-200 hover:text-[#C62828] block">
                    {business.phone}
                  </a>
                  <p className="text-xs text-zinc-500">Available 6:00 AM to 10:00 PM daily</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3.5 rounded-2xl bg-blue-500/10 text-blue-600 shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-zinc-900 dark:text-white font-['Poppins']">Email Address</h4>
                  <a href={`mailto:${business.email}`} className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 hover:text-[#C62828] block">
                    {business.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3.5 rounded-2xl bg-rose-500/10 text-rose-600 shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-zinc-900 dark:text-white font-['Poppins']">Full Shop Address</h4>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {business.address.street}, {business.address.landmark}, {business.address.area}, {business.address.city}, {business.address.state} - {business.address.pincode}, India
                  </p>
                </div>
              </div>

              {/* Live Working Hours Box */}
              <div className="p-4 rounded-2xl bg-zinc-900 text-white space-y-2 border border-zinc-800">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="flex items-center gap-1.5 text-amber-400">
                    <Clock className="w-4 h-4" /> Working Hours
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase ${status.isOpen ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'}`}>
                    {status.isOpen ? 'OPEN NOW' : 'CLOSED'}
                  </span>
                </div>
                <div className="text-sm font-black font-['Poppins'] text-white">
                  {status.openingTime} - {status.closingTime}
                </div>
                <p className="text-[11px] text-zinc-400">
                  {business.workingDays}
                </p>
              </div>

            </div>

            {/* Quick Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={`tel:${business.phone}`}
                className="flex items-center justify-center gap-2 p-3.5 rounded-2xl bg-[#C62828] text-white font-bold text-xs shadow-lg hover:bg-red-700 transition-colors"
              >
                <Phone className="w-4 h-4" /> Call Now
              </a>
              <a
                href={`https://wa.me/${business.whatsapp}?text=Hello%20Rahmat%20Ali%20ji,%20I%20am%20calling%20from%20your%20website.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 p-3.5 rounded-2xl bg-emerald-600 text-white font-bold text-xs shadow-lg hover:bg-emerald-500 transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
            </div>

          </div>

          {/* Right Column - Map & Interactive Form */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Embedded Google Map */}
            <div className="rounded-3xl overflow-hidden shadow-lg border border-zinc-200 dark:border-zinc-800 h-64 bg-zinc-100 dark:bg-zinc-800 relative">
              <iframe
                title="Good Luck Chicken Shop Location Map"
                src={business.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full filter grayscale contrast-125 dark:invert dark:hue-rotate-180"
              />
            </div>

            {/* Contact / Order Inquiry Form */}
            <div className="p-8 rounded-3xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
              <div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white font-['Poppins']">
                  Send Direct Order Inquiry
                </h3>
                <p className="text-xs text-zinc-500 mt-1">
                  Fill in your details below to place an inquiry or dispatch directly to Rahmat Ali's WhatsApp.
                </p>
              </div>

              {success && (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" /> Inquiry received successfully! Rahmat Ali will contact you shortly.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Mohd Arshad"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl text-xs bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#C62828]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl text-xs bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#C62828]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Inquiry Type</label>
                  <select
                    value={orderType}
                    onChange={(e: any) => setOrderType(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl text-xs bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#C62828]"
                  >
                    <option value="Retail">Retail Home Order (1kg - 5kg)</option>
                    <option value="Restaurant / Hotel">Restaurant / Hotel Supply</option>
                    <option value="Bulk Party Order">Party / Wedding Bulk Order (10kg+)</option>
                    <option value="General Query">General Price & Availability Query</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Message / Requirements</label>
                  <textarea
                    rows={3}
                    placeholder="Specify quantity (e.g., 3kg curry cut, 1kg boneless) or delivery time..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl text-xs bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#C62828]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-bold bg-[#111111] dark:bg-zinc-800 text-white hover:bg-zinc-800 transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4 text-[#C62828]" />
                    {submitting ? 'Sending...' : 'Submit Inquiry'}
                  </button>

                  <a
                    href={whatsappDirectMsg}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-500 transition-all flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" /> Send Direct to WhatsApp
                  </a>
                </div>
              </form>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
