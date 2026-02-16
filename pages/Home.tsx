
import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Star, Coffee, Wifi, ShieldCheck, Car, 
  Award, Users, Gamepad2, Tv, ChevronLeft, ChevronRight 
} from 'lucide-react';
import { useApp } from '../AppContext';

const GALLERY_IMAGES = [
  { url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80', title: 'Hotel Exterior' },
  { url: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80', title: 'Grand Reception' },
  { url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80', title: 'Premium Suite' },
  { url: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80', title: 'Event Hall' },
  { url: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80', title: 'Global Bar' },
  { url: 'https://images.unsplash.com/photo-1609132718484-cc90df3417f8?auto=format&fit=crop&w=1200&q=80', title: 'Snooker Lounge' },
  { url: 'https://images.unsplash.com/photo-1560624052-449f5ddf0c31?auto=format&fit=crop&w=1200&q=80', title: 'Executive Bar' },
  { url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80', title: 'Silver Room' },
  { url: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80', title: 'Gourmet Kitchen' },
  { url: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80', title: 'Garden Environment' }
];

export const Home: React.FC = () => {
  const { rooms } = useApp();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-scroll logic
  useEffect(() => {
    let interval: number;
    if (!isPaused) {
      interval = window.setInterval(() => {
        if (scrollRef.current) {
          const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
          // Reset to start if reached the end, otherwise scroll by 1 pixel
          if (scrollLeft + clientWidth >= scrollWidth - 1) {
            scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
            scrollRef.current.scrollBy({ left: 2, behavior: 'auto' });
          }
        }
      }, 30); // Higher frequency for smoother motion
    }
    return () => clearInterval(interval);
  }, [isPaused]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=80" 
            className="w-full h-full object-cover ken-burns"
            alt="Pleasure Hotel Exterior"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-serif font-bold mb-6 reveal reveal-up">
            Excellence & <span className="text-amber-500 italic">Comfort</span>
          </h1>
          <p className="text-xl md:text-2xl mb-12 text-slate-200 font-light reveal reveal-up delay-100">
            Discover a world of luxury and elegance in the heart of Ogun State.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center reveal reveal-up delay-200">
            <Link 
              to="/book" 
              className="bg-amber-500 hover:bg-amber-600 text-white px-12 py-5 rounded-full font-bold text-lg transition-all shadow-2xl active:scale-95"
            >
              Book Your Stay
            </Link>
            <Link 
              to="/rooms" 
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-12 py-5 rounded-full font-bold text-lg transition-all active:scale-95"
            >
              Explore Rooms
            </Link>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-32 bg-stone-50 relative overflow-hidden">
        <div className="absolute -top-10 -left-10 text-[20rem] font-serif font-bold text-slate-200/10 select-none pointer-events-none">
          LUXURY
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
            
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="reveal reveal-left">
                <div className="inline-flex items-center gap-3 bg-white px-6 py-2 rounded-full shadow-sm border border-amber-100 mb-8">
                  <Award size={16} className="text-amber-500 animate-pulse" />
                  <span className="text-amber-600 font-bold uppercase tracking-[0.25em] text-[10px]">Estd. 2010 • Signature Quality</span>
                </div>
                
                <h2 className="text-4xl md:text-7xl font-serif font-bold text-slate-900 mb-10 leading-tight">
                  A Heritage of <span className="text-amber-500">Pleasure</span>
                </h2>
                
                <div className="space-y-8 text-slate-600 text-xl leading-relaxed font-light mb-12">
                  <p>
                    Nestled in the tranquil landscapes of Arigbajo, Ogun State, <span className="font-bold text-slate-900">Pleasure Hotel</span> is the definitive destination for travelers seeking a seamless blend of sophistication and warmth.
                  </p>
                  <p>
                    Enjoy our newly integrated <span className="text-slate-900 font-bold">Snooker Board Lounge</span> and high-definition <span className="text-slate-900 font-bold">Cable TV</span> in every room, ensuring your stay is as entertaining as it is comfortable.
                  </p>
                </div>

                <div className="flex items-center gap-8 mb-12 reveal reveal-up delay-200">
                  <div className="h-20 w-1 bg-amber-500/30 rounded-full"></div>
                  <div>
                    <p className="text-slate-500 italic font-serif text-lg">"Turning your transit into a memory of absolute comfort and entertainment."</p>
                    <p className="mt-3 text-sm font-bold uppercase tracking-widest text-slate-900">Executive Management</p>
                  </div>
                </div>

                <Link 
                  to="/facilities" 
                  className="inline-flex items-center gap-6 bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold hover:bg-amber-500 transition-all shadow-2xl group active:scale-95"
                >
                  <span>Explore Our Facilities</span>
                  <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 reveal reveal-right">
              <div className="relative h-[600px] w-full">
                <div className="absolute top-0 right-0 w-[85%] h-[85%] rounded-[4rem] overflow-hidden shadow-2xl z-20 border-[12px] border-white hover-lift">
                  <img 
                    src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80" 
                    className="w-full h-full object-cover img-zoom-hover" 
                    alt="Luxury Lobby" 
                  />
                </div>
                
                <div className="absolute bottom-0 left-0 w-[60%] h-[60%] rounded-[3.5rem] overflow-hidden shadow-2xl z-30 border-[12px] border-white translate-y-8 hover-lift delay-100">
                  <img 
                    src="https://images.unsplash.com/photo-1609132718484-cc90df3417f8?auto=format&fit=crop&w=600&q=80" 
                    className="w-full h-full object-cover img-zoom-hover" 
                    alt="Snooker Lounge" 
                  />
                </div>

                <div className="absolute top-20 left-0 w-32 h-32 bg-amber-500 rounded-[2rem] z-40 shadow-2xl flex items-center justify-center text-white -rotate-12 animate-bounce-slow">
                  <div className="text-center">
                    <p className="text-[10px] font-bold uppercase tracking-widest">Rated</p>
                    <p className="text-3xl font-serif font-bold leading-none">5.0</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest">Excellent</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Room Preview */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 reveal reveal-up">
            <h2 className="text-5xl font-serif font-bold mb-6 text-slate-900">Curated Accommodations</h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto font-light">Meticulously designed suites featuring Cable TV and premium amenities tailored for your relaxation.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {rooms.map((room, idx) => (
              <div key={room.id} className={`reveal reveal-up delay-${(idx + 1) * 100} hover-lift group`}>
                <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-lg border border-slate-100 h-full flex flex-col">
                  <div className="relative h-80 overflow-hidden">
                    <img src={room.image} className="w-full h-full object-cover img-zoom-hover" alt={room.name} />
                    <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md text-slate-900 px-6 py-2 rounded-full text-sm font-bold shadow-xl border border-white/20">
                      ₦{room.price.toLocaleString()}{room.isPerHour ? '/hr' : '/night'}
                    </div>
                  </div>
                  <div className="p-10 flex-grow flex flex-col">
                    <h3 className="text-2xl font-serif font-bold mb-3 group-hover:text-amber-600 transition-colors">{room.name}</h3>
                    <p className="text-slate-500 text-sm mb-8 line-clamp-3 font-light leading-relaxed">{room.description}</p>
                    <Link 
                      to="/rooms" 
                      className="mt-auto w-full block text-center bg-slate-50 border border-slate-200 py-4 rounded-xl font-bold hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-300"
                    >
                      View Suite Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Highlight (Services) */}
      <section className="py-24 bg-slate-900 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
            {[
              { icon: Coffee, title: 'Global Bar', sub: 'World-Class Spirits' },
              { icon: Gamepad2, title: 'Snooker', sub: 'Games Lounge' },
              { icon: Tv, title: 'Cable TV', sub: 'HD Entertainment' },
              { icon: Wifi, title: 'Fast WiFi', sub: 'Fiber Connectivity' },
              { icon: ShieldCheck, title: '24/7 Safety', sub: 'Police Supervised' },
              { icon: Car, title: 'Valet Parking', sub: 'Secure & Spacious' }
            ].map((stat, i) => (
              <div key={i} className={`space-y-6 reveal reveal-up delay-${i * 100} group`}>
                <div className="bg-amber-500/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto text-amber-500 group-hover:bg-amber-500 group-hover:text-white transition-all duration-500 transform group-hover:rotate-12">
                  <stat.icon size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">{stat.title}</h4>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">{stat.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Auto-Scrolling Gallery */}
      <section className="py-24 bg-white relative group">
        <div className="max-w-[1400px] mx-auto px-4 mb-12 flex items-center justify-between reveal reveal-up">
          <div>
            <h2 className="text-4xl font-serif font-bold text-slate-900">Experience the Vibe</h2>
            <p className="text-slate-500 mt-2 font-light">Take a virtual tour through our world-class facilities and serene environments.</p>
          </div>
          <div className="hidden md:flex gap-4">
            <button 
              onClick={() => scroll('left')}
              className="p-4 rounded-full border border-slate-200 hover:bg-slate-900 hover:text-white transition-all shadow-md active:scale-90"
              aria-label="Scroll Left"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="p-4 rounded-full border border-slate-200 hover:bg-slate-900 hover:text-white transition-all shadow-md active:scale-90"
              aria-label="Scroll Right"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div 
          ref={scrollRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="flex overflow-x-auto gap-6 px-4 pb-8 no-scrollbar scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {GALLERY_IMAGES.map((img, i) => (
            <div 
              key={i} 
              className="min-w-[320px] md:min-w-[450px] h-[300px] md:h-[400px] rounded-[2rem] overflow-hidden relative shadow-xl group/item reveal reveal-up"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <img 
                src={img.url} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover/item:scale-110" 
                alt={img.title} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity duration-500 flex items-end p-8">
                <div>
                  <h4 className="text-white font-serif text-2xl font-bold transform translate-y-4 group-hover/item:translate-y-0 transition-transform duration-500">{img.title}</h4>
                  <p className="text-amber-500 text-xs font-bold uppercase tracking-widest mt-2 transform translate-y-4 group-hover/item:translate-y-0 transition-transform duration-500 delay-75">Pleasure Excellence</p>
                </div>
              </div>
            </div>
          ))}
          {/* Duplicate for seamless infinite feel if scrolling purely automatically, 
              but since we have manual arrows we keep it as a long strip */}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-stone-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 reveal reveal-up">
            <h2 className="text-5xl font-serif font-bold text-slate-900">Voices of Pleasure</h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto mt-6 rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[1,2,3].map(i => (
              <div key={i} className={`bg-white p-12 rounded-[2.5rem] relative shadow-xl border border-slate-100 reveal reveal-up delay-${i * 100} hover-lift`}>
                <Star className="text-amber-500 absolute top-10 right-10" fill="currentColor" size={24} />
                <p className="text-slate-600 text-lg mb-10 italic font-light leading-relaxed">
                  "The service was impeccable. From the prompt check-in to the ambiance of the Snooker lounge, everything at Pleasure Hotel exceeded my expectations."
                </p>
                <div className="flex items-center space-x-5">
                  <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 border-2 border-slate-50">
                    <Users size={28} />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900">Honored Guest {i}</h5>
                    <span className="text-[10px] text-amber-600 font-bold uppercase tracking-widest">Verified Traveler</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 relative overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0 opacity-30">
          <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=80" className="w-full h-full object-cover" alt="" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto text-center px-4 reveal reveal-up">
          <h2 className="text-5xl md:text-7xl font-serif font-bold text-white mb-12">Ready for an <span className="text-amber-500 italic">Exceptional</span> Stay?</h2>
          <Link 
            to="/book" 
            className="inline-block bg-amber-500 text-white px-16 py-6 rounded-full font-bold text-2xl hover:bg-white hover:text-amber-600 transition-all shadow-2xl transform hover:scale-105 active:scale-95"
          >
            Confirm Your Reservation
          </Link>
          <p className="text-slate-400 mt-10 font-medium tracking-[0.3em] uppercase text-xs">Available 24/7 for your convenience</p>
        </div>
      </section>
    </div>
  );
};
