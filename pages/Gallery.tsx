
import React, { useState } from 'react';
import { GALLERY_DATA } from '../constants';
import { Camera, Star, Filter, ChevronDown, Image as ImageIcon } from 'lucide-react';

export const Gallery: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');
  
  const categories = ['all', 'rooms', 'events', 'bars', 'exterior', 'interior'];
  
  const filteredItems = filter === 'all' 
    ? GALLERY_DATA 
    : GALLERY_DATA.filter(item => item.category === filter);

  return (
    <div className="overflow-hidden bg-white">
      {/* Cinematic Gallery Hero */}
      <section className="relative h-[80vh] flex items-center justify-center text-white">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=80" 
            className="w-full h-full object-cover ken-burns"
            alt="Pleasure Hotel Visuals"
          />
          {/* Multi-layered atmospheric overlays for maximum readability */}
          <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-[2px]"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-transparent to-white"></div>
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto reveal reveal-up">
          <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-2xl px-6 py-2.5 rounded-full border border-white/30 mb-10 shadow-2xl mx-auto ring-1 ring-white/20">
            <Camera size={16} className="text-amber-500" />
            <span className="text-white font-bold uppercase tracking-[0.4em] text-[10px]">The Visual Experience</span>
          </div>
          
          <h1 className="text-6xl md:text-9xl font-serif font-bold mb-8 leading-tight drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]">
            The Art of <br />
            <span className="text-amber-500 italic">Pleasure</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-100 font-light max-w-2xl mx-auto leading-relaxed drop-shadow-[0_4px_6px_rgba(0,0,0,0.8)] px-4">
            A curated visual journey through the refined spaces and serene environments that define our heritage of hospitality.
          </p>
        </div>

        {/* Floating Category Navigation */}
        <div className="absolute bottom-0 left-0 w-full translate-y-1/2 z-30 px-4">
          <div className="max-w-4xl mx-auto bg-white p-3 rounded-[2.5rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] border border-slate-100 flex flex-wrap justify-center gap-2 md:gap-4 reveal reveal-up delay-300">
            {categories.map((cat, i) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-8 py-4 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-500 border ${
                  filter === cat 
                  ? 'bg-slate-900 border-slate-900 text-white shadow-xl scale-105' 
                  : 'bg-white border-slate-50 text-slate-400 hover:border-amber-500 hover:text-amber-600 hover:bg-amber-50/30'
                }`}
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Spacing for floating nav */}
      <div className="h-24 md:h-32"></div>

      {/* Gallery Content */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-6 reveal reveal-up">
          <div>
            <h2 className="text-4xl font-serif font-bold text-slate-900">Curated Collection</h2>
            <div className="w-20 h-1 bg-amber-500 mt-4 rounded-full"></div>
          </div>
          <div className="flex items-center gap-3 text-slate-400 font-bold uppercase tracking-widest text-[10px] bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100">
            <ImageIcon size={14} className="text-amber-500" />
            <span>Showing {filteredItems.length} Perspectives</span>
          </div>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {filteredItems.map((item, i) => (
            <div 
              key={item.id} 
              className="relative group overflow-hidden rounded-[2.5rem] break-inside-avoid shadow-xl hover-lift reveal reveal-up"
              style={{ transitionDelay: `${(i % 3) * 100}ms` }}
            >
              <img 
                src={item.url} 
                className="w-full object-cover img-zoom-hover transition-transform duration-1000" 
                alt={item.title}
              />
              
              {/* Overlay elements */}
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">
                <span className="bg-white/20 backdrop-blur-xl text-white text-[9px] font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full border border-white/30">
                  {item.category}
                </span>
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-10">
                <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 w-full">
                  <div className="flex items-center gap-2 mb-3">
                    <Star size={14} className="text-amber-500" fill="currentColor" />
                    <span className="text-amber-500 text-[10px] font-bold uppercase tracking-widest">Pleasure Standard</span>
                  </div>
                  <h4 className="text-white font-serif text-2xl font-bold">{item.title}</h4>
                </div>
              </div>
              
              <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-10 pointer-events-none transition-opacity"></div>
            </div>
          ))}
        </div>
        
        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="py-32 text-center reveal reveal-up">
            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
              <Camera size={40} />
            </div>
            <h3 className="text-2xl font-serif font-bold text-slate-900">No images found</h3>
            <p className="text-slate-500 mt-2">Try selecting a different category from the filters above.</p>
          </div>
        )}
      </section>

      {/* Featured Quote Section */}
      <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-amber-500/5 shimmer pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10 reveal reveal-up">
          <Star className="text-amber-500 mx-auto mb-8 animate-pulse" size={32} />
          <h2 className="text-4xl md:text-5xl font-serif font-bold italic leading-relaxed">
            "We don't just provide a room; we provide a canvas where your memories of comfort are painted."
          </h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto mt-10 rounded-full"></div>
          <p className="mt-8 text-slate-400 font-bold uppercase tracking-[0.4em] text-[10px]">The Pleasure Promise</p>
        </div>
      </section>
    </div>
  );
};
