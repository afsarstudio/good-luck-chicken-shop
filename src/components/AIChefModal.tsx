import React, { useState } from 'react';
import { Sparkles, X, Utensils, Users, ChefHat, Send, CheckCircle2 } from 'lucide-react';

interface AIChefModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledCut?: string;
  whatsappNumber: string;
}

export const AIChefModal: React.FC<AIChefModalProps> = ({
  isOpen,
  onClose,
  prefilledCut = '',
  whatsappNumber
}) => {
  const [dishName, setDishName] = useState('');
  const [cutType, setCutType] = useState(prefilledCut || 'Chicken Curry Cut');
  const [guestCount, setGuestCount] = useState(4);
  const [cookingMethod, setCookingMethod] = useState('Indian Gravy / Korma');
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleConsultAI = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/ai/recipe-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dishName,
          cutType,
          guestCount,
          cookingMethod
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.recommendation) {
          setRecommendation(data.recommendation);
          setLoading(false);
          return;
        }
      }
    } catch (err) {
      console.warn('Backend AI recipe service unavailable, using smart client-side advisor:', err);
    }

    // Client-side fallback calculation
    const estWeight = (guestCount * (cutType.includes('Boneless') || cutType.includes('Breast') ? 0.2 : 0.25)).toFixed(1);
    const fallbackMessage = `👨‍🍳 GOOD LUCK AI FRESH MEAT RECOMMENDATION
• Recipe / Dish: ${dishName || cutType}
• Guest Count: ${guestCount} Person(s)
• Recommended Weight: ~${estWeight} KG of ${cutType}

💡 Master Butcher Advice by Rahmat Ali:
1. Ideal Cut Selection: For ${cookingMethod}, we recommend requesting fresh ${cutType} carved from our 6 AM morning arrival.
2. Hygiene & Prep: Wash thoroughly in cold water with salt. For gravy dishes, retain bone moisture for rich natural flavor.
3. Marination Tip: Apply ginger-garlic paste, fresh curd, red chilli, and mustard oil 30 minutes before cooking.

📞 Direct WhatsApp Order:
Click below to transmit this calculation directly to Rahmat Ali for immediate home delivery or counter pickup!`;

    setRecommendation(fallbackMessage);
    setLoading(false);
  };

  const whatsappOrderUrl = `https://wa.me/${whatsappNumber}?text=Hello%20Rahmat%20Ali%20ji,%20I%20consulted%20the%20AI%20Chef%20for%20${encodeURIComponent(dishName || cutType)}%20for%20${guestCount}%20guests.%20Please%20prepare%20my%20fresh%20order.`;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-zinc-900 border border-zinc-800 text-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl relative space-y-6 my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="p-3.5 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">
              Powered by AI • Good Luck Fresh Meats
            </span>
            <h3 className="text-xl sm:text-2xl font-black font-['Poppins']">
              AI Fresh Cut & Recipe Assistant
            </h3>
          </div>
        </div>

        {/* Form or Result */}
        {!recommendation ? (
          <form onSubmit={handleConsultAI} className="space-y-4">
            <p className="text-xs text-zinc-300 leading-relaxed">
              Not sure which chicken cut to buy or how much weight you need for your family party? Let our AI Chef calculate the exact quantity and marination tips!
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-zinc-400 mb-1">Dish Name / Idea</label>
                <input
                  type="text"
                  placeholder="e.g. Butter Chicken, Biryani, Tikka, Chilli"
                  value={dishName}
                  onChange={(e) => setDishName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl text-xs bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-zinc-400 mb-1">Preferred Cut</label>
                <select
                  value={cutType}
                  onChange={(e) => setCutType(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl text-xs bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option value="Chicken Curry Cut">Chicken Curry Cut (Bone-in)</option>
                  <option value="Chicken Boneless">Chicken Boneless Cubes</option>
                  <option value="Chicken Breast">Chicken Breast Fillet</option>
                  <option value="Chicken Wings">Chicken Wings</option>
                  <option value="Chicken Leg Piece">Chicken Leg / Drumstick</option>
                  <option value="Chicken Keema">Fresh Minced Keema</option>
                  <option value="Whole Chicken">Whole Dressed Chicken</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-zinc-400 mb-1">Number of Guests / People</label>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-zinc-500" />
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-xl text-xs bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-zinc-400 mb-1">Cooking Style</label>
                <select
                  value={cookingMethod}
                  onChange={(e) => setCookingMethod(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl text-xs bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option value="Indian Gravy / Korma">Indian Gravy / Korma / Handi</option>
                  <option value="Dum Biryani">Hyderabadi / Awadhi Dum Biryani</option>
                  <option value="Tandoori / Barbecue">Tandoori / Barbecue / Roast</option>
                  <option value="Crispy Deep Fry">Crispy Deep Fry / Indo-Chinese</option>
                  <option value="Diet High Protein Meal">Diet High Protein Pan-Seared</option>
                </select>
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2.5 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-400 text-black transition-all flex items-center gap-2 shadow-lg cursor-pointer"
              >
                <ChefHat className="w-4 h-4" />
                {loading ? 'Consulting Chef AI...' : 'Get Recipe & Weight Advice'}
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-6">
            <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 leading-relaxed space-y-3 max-h-96 overflow-y-auto whitespace-pre-line font-['Inter']">
              {recommendation}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <button
                onClick={() => setRecommendation(null)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-bold bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
              >
                ← Ask Another Question
              </button>

              <a
                href={whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" /> Order Fresh Cut on WhatsApp
              </a>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
