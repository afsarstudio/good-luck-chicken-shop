import React, { useState } from 'react';
import { Star, MessageSquareQuote, CheckCircle, Plus, User, MapPin } from 'lucide-react';
import { Review } from '../types';

interface ReviewsProps {
  reviews: Review[];
  onReviewSubmitted: (newReview: Review) => void;
}

export const Reviews: React.FC<ReviewsProps> = ({ reviews, onReviewSubmitted }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [location, setLocation] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!author || !comment) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ author, rating, comment, location })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.review) {
          onReviewSubmitted(data.review);
          setAuthor('');
          setComment('');
          setLocation('');
          setModalOpen(false);
          setSubmitting(false);
          return;
        }
      }
    } catch (err) {
      console.warn('Backend endpoint unavailable, applying local review state', err);
    }

    // Local state fallback for client-only / static deployments
    const localReview: Review = {
      id: 'rev-' + Date.now(),
      author,
      rating,
      date: 'Just Now',
      comment,
      location: location || 'Siddharth Nagar',
      verified: true
    };
    onReviewSubmitted(localReview);
    setAuthor('');
    setComment('');
    setLocation('');
    setModalOpen(false);
    setSubmitting(false);
  };

  return (
    <section id="reviews" className="py-20 bg-white dark:bg-[#111111] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold text-[#C62828] bg-red-100 dark:bg-red-950/40 dark:text-red-400 uppercase tracking-widest">
              <MessageSquareQuote className="w-4 h-4" /> Real Customer Voice
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-900 dark:text-white uppercase font-['Poppins']">
              Trusted By <span className="text-[#C62828]">10,000+ Locals</span>
            </h2>
            <p className="text-base text-zinc-600 dark:text-zinc-400">
              Read genuine feedback from families, hotels, dhabas, and caterers across Naugarh and Siddharth Nagar.
            </p>
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#C62828] hover:bg-red-700 text-white font-bold text-xs shadow-lg shadow-red-900/20 transition-all shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Write a Customer Review
          </button>
        </div>

        {/* Google Style Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="p-6 rounded-3xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4 hover:shadow-md transition-shadow"
            >
              {/* Top User Info */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#C62828] to-amber-600 text-white font-bold text-sm flex items-center justify-center shadow-md">
                    {rev.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-zinc-900 dark:text-white font-['Poppins'] flex items-center gap-1.5">
                      {rev.author}
                      {rev.verified && (
                        <CheckCircle className="w-3.5 h-3.5 text-blue-500" title="Verified Customer" />
                      )}
                    </h4>
                    <div className="text-[11px] text-zinc-500 flex items-center gap-2">
                      {rev.location && (
                        <span className="flex items-center gap-0.5">
                          <MapPin className="w-3 h-3 text-red-500" /> {rev.location}
                        </span>
                      )}
                      <span>• {rev.date}</span>
                    </div>
                  </div>
                </div>

                {/* Stars */}
                <div className="flex items-center gap-0.5 text-amber-400">
                  {[...Array(5)].map((_, idx) => (
                    <Star
                      key={idx}
                      className={`w-4 h-4 ${
                        idx < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-zinc-300 dark:text-zinc-700'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Comment */}
              <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed font-['Inter']">
                "{rev.comment}"
              </p>

              {/* Verified Tag */}
              <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-[10px] text-zinc-500">
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                  ✓ Fresh Batch Buyer
                </span>
                <span>Good Luck Chicken Shop</span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Review Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-zinc-200 dark:border-zinc-800 shadow-2xl text-zinc-900 dark:text-white space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold font-['Poppins']">Share Your Review</h3>
              <button
                onClick={() => setModalOpen(false)}
                className="text-zinc-400 hover:text-zinc-600 dark:hover:text-white text-sm"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mohd Rashid"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl text-xs bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-[#C62828]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Your Area / Hotel</label>
                <input
                  type="text"
                  placeholder="e.g. Purani Naugarh"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl text-xs bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-[#C62828]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Rating</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="p-1 cursor-pointer"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-zinc-300 dark:text-zinc-700'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Feedback</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell us about the freshness, cutting quality, packaging, or delivery..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl text-xs bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-[#C62828]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold bg-[#C62828] text-white hover:bg-red-700 transition-colors"
                >
                  {submitting ? 'Submitting...' : 'Post Review'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
