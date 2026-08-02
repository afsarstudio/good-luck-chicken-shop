import React, { useState } from 'react';
import { Camera, X, ZoomIn, Eye } from 'lucide-react';
import { GalleryImage } from '../types';

interface GalleryProps {
  gallery: GalleryImage[];
}

export const Gallery: React.FC<GalleryProps> = ({ gallery }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const categories = ['All', 'Shop', 'Fresh Cut', 'Packaging', 'Hygiene'];

  const filtered = activeCategory === 'All'
    ? gallery
    : gallery.filter((img) => img.category === activeCategory);

  return (
    <section id="gallery" className="py-20 bg-[#F7F7F7] dark:bg-[#111111] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold text-[#C62828] bg-red-100 dark:bg-red-950/40 dark:text-red-400 uppercase tracking-widest">
            <Camera className="w-4 h-4" /> Shop & Product Showcase
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-900 dark:text-white uppercase font-['Poppins']">
            Our Gallery & <span className="text-[#C62828]">Fresh Standards</span>
          </h2>
          <p className="text-base text-zinc-600 dark:text-zinc-400">
            Real snapshots from our shop counter at Lumbani Road, Purani Naugarh.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#C62828] text-white shadow-lg shadow-red-900/30'
                  : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group relative h-72 rounded-3xl overflow-hidden cursor-pointer bg-zinc-200 dark:bg-zinc-800 shadow-sm hover:shadow-2xl transition-all duration-300 border border-zinc-200 dark:border-zinc-800"
            >
              <img
                src={item.url}
                alt={item.title}
                width="600"
                height="300"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-white">
                <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">
                  {item.category}
                </span>
                <h4 className="text-lg font-bold font-['Poppins']">{item.title}</h4>
                <div className="flex items-center gap-1.5 text-xs text-zinc-300 mt-2">
                  <Eye className="w-3.5 h-3.5 text-[#C62828]" /> Click to view lightbox
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 text-white shadow-2xl">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 p-3 rounded-full bg-black/60 hover:bg-black text-white transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative h-[70vh] bg-black flex items-center justify-center overflow-hidden">
              <img
                src={selectedImage.url}
                alt={selectedImage.title}
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <div className="p-6 flex items-center justify-between border-t border-zinc-800 bg-zinc-950">
              <div>
                <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                  {selectedImage.category}
                </span>
                <h3 className="text-xl font-bold font-['Poppins']">{selectedImage.title}</h3>
              </div>

              <a
                href="https://wa.me/918604230358?text=Hello%20Rahmat%20Ali%20ji,%20I%20saw%20your%20shop%20gallery%20and%20want%20to%20order."
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition-all"
              >
                Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
