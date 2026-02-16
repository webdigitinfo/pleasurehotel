
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, Wine, Utensils, Shield, Zap, Car, 
  DoorClosed, Gamepad2, Tv, CheckCircle, 
  Star, Coffee, Wifi, ShieldCheck 
} from 'lucide-react';

export const Facilities: React.FC = () => {
  const facilityList = [
    {
      title: 'Snooker & Indoor Games',
      category: 'Leisure',
      desc: 'Our modern games lounge features a professional snooker board and various board games for guests.',
      icon: <Gamepad2 size={32} />,
      img: 'https://images.unsplash.com/photo-1609132718484-cc90df3417f8?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Global Bar & Lounge',
      category: 'Social',
      desc: 'An exquisite selection of international beverages served in a sophisticated environment.',
      icon: <Wine size={32} />,
      img: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Cable TV Entertainment',
      category: 'In-Room',
      desc: 'All our rooms are equipped with premium high-definition Cable TV offering local and international channels.',
      icon: <Tv size={32} />,
      img: 'https://images.unsplash.com/photo-1593359677759-543733f79da1?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Private Executive Bar',
      category: 'Exclusive',
      desc: 'A discreet and exclusive space for private meetings and premium relaxation.',
      icon: <DoorClosed size={32} />,
      img: 'https://images.unsplash.com/photo-1560624052-449f5ddf0c31?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Professional Kitchens',
      category: 'Dining',
      desc: 'Manned by top chefs serving local and international delicacies 24/7.',
      icon: <Utensils size={32} />,
      img: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Secure Car Park',
      category: 'Security',
      desc: 'Spacious and well-lit parking area with round-the-clock surveillance.',
      icon: <Car size={32} />,
      img: 'https://images.unsplash.com/photo-1573348722427-f1d6819fdf98?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Uninterrupted Power',
      category: 'Essentials',
      desc: 'Dual-backup power systems ensuring your stay is never in the dark.',
      icon: <Zap size={32} />,
      img: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: '24/7 Security',
      category: 'Safety',
      desc: 'Round-the-clock professional security and police supervision for your peace of mind.',
      icon: <ShieldCheck size={32} />,
      img: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=800&q=80'
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Cinematic Hero */}
      <section className="relative h-[70vh] flex items-center justify-center text-white">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1920&q=80" 
            className="w-full h-full object-cover ken-burns"
            alt="Pleasure Hotel Facilities"
          />
          <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-[2px]"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto reveal reveal-up">
          <span className="text-amber-500 font-bold uppercase tracking-[0.4em] text-xs mb-6 block">The Pleasure Standard</span>
          <h1 className="text-6xl md:text-8xl font-serif font-bold mb-8">World-Class <span className="text-amber-500 italic">Amenities</span></h1>
          <p className="text-xl text-slate-300 font-light max-w-2xl mx-auto leading-relaxed">
            Beyond the bedroom, we provide a sophisticated ecosystem of leisure, entertainment, and professional services.
          </p>
        </div>
      </section>

      {/* Floating Quick Features */}
      <section className="relative z-20 -mt-16 pb-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {[
              { icon: Wifi, label: 'High-Speed WiFi' },
              { icon: Coffee, label: '24/7 Dining' },
              { icon: Shield, label: 'Police Security' },
              { icon: Zap, label: 'Backup Power' }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-[2rem] shadow-2xl border border-slate-100 flex flex-col items-center text-center hover-lift reveal reveal-up" style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="w-14 h-14 bg-amber-500/10 rounded-2xl flex items-center justify-center text-amber-500 mb-4">
                  <item.icon size={28} />
                </div>
                <span className="font-bold text-slate-900 text-sm tracking-wide">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Facilities Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 reveal reveal-up">
            <h2 className="text-5xl font-serif font-bold text-slate-900 mb-6">Signature Services</h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto rounded-full mb-8"></div>
            <p className="text-slate-500 max-w-2xl mx-auto font-light text-lg">Every facility at Pleasure Hotel is maintained to international standards, ensuring your comfort is never compromised.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {facilityList.map((f, i) => (
              <div key={i} className="group relative overflow-hidden rounded-[2.5rem] shadow-xl h-[450px] reveal reveal-up" style={{ transitionDelay: `${(i % 4) * 100}ms` }}>
                <img src={f.img} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={f.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-90"></div>
                
                <div className="absolute top-6 right-6">
                  <span className="bg-white/10 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-white/20">
                    {f.category}
                  </span>
                </div>

                <div className="absolute bottom-0 p-8 text-white transition-all transform group-hover:-translate-y-2">
                  <div className="bg-amber-500 w-12 h-12 rounded-xl flex items-center justify-center mb-6 text-white shadow-lg shadow-amber-500/40">
                    {React.cloneElement(f.icon as React.ReactElement<{ size?: number }>, { size: 24 })}
                  </div>
                  <h3 className="text-2xl font-serif font-bold mb-3">{f.title}</h3>
                  <p className="text-slate-300 text-sm leading-relaxed font-light line-clamp-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Grand Events Section (Dark Theme) */}
      <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[100px] -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-[100px] -ml-48 -mb-48"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2 reveal reveal-left">
              <div className="inline-flex items-center gap-3 bg-amber-500/10 px-4 py-1.5 rounded-full mb-8 border border-amber-500/20">
                <Star size={14} className="text-amber-500" />
                <span className="text-amber-500 font-bold uppercase tracking-widest text-[10px]">Premier Venue in Ogun State</span>
              </div>
              
              <h2 className="text-5xl md:text-7xl font-serif font-bold mb-8 leading-tight">
                250-Capacity <span className="text-amber-500 italic">Grand Hall</span>
              </h2>
              
              <p className="text-slate-400 mb-12 text-xl font-light leading-relaxed">
                From luxury weddings to corporate summits, our multi-purpose hall is designed to handle events with unmatched elegance and technical precision.
              </p>
              
              <div className="grid grid-cols-2 gap-8 mb-12">
                {[
                  'Central Air-Conditioning',
                  'Professional Audio-Visual',
                  'Dedicated VIP Lounge',
                  'Integrated Catering Kitchen',
                  'Modern Restrooms',
                  'Security Supervised'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0">
                      <CheckCircle size={14} className="text-amber-500" />
                    </div>
                    <span className="text-sm text-slate-300 font-medium">{item}</span>
                  </div>
                ))}
              </div>
              
              <Link 
                to="/contact"
                className="inline-block bg-amber-500 text-white px-12 py-5 rounded-2xl font-bold hover:bg-white hover:text-amber-600 transition-all shadow-2xl shadow-amber-500/20 active:scale-95 text-center"
              >
                Inquire About Availability
              </Link>
            </div>
            
            <div className="lg:w-1/2 relative reveal reveal-right">
               <div className="relative rounded-[4rem] overflow-hidden shadow-2xl border-[12px] border-white/5 hover-lift">
                  <div className="absolute inset-0 bg-slate-900/20 z-10"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80" 
                    className="w-full h-full object-cover img-zoom-hover" 
                    alt="Event Hall Interior" 
                  />
                  <div className="absolute inset-0 rounded-[4rem] shimmer opacity-10 pointer-events-none"></div>
               </div>
               
               {/* Accent Badge */}
               <div className="absolute -bottom-10 -left-10 bg-amber-500 p-8 rounded-[3rem] shadow-2xl max-w-[200px] text-center rotate-6 animate-bounce-slow">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white/80">Capacity</p>
                  <p className="text-4xl font-serif font-bold text-white">250+</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white/80">Guests</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leisure Highlight Section */}
      <section className="py-32 bg-stone-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-20">
            <div className="lg:w-1/2 reveal reveal-right text-right lg:text-left">
              <h2 className="text-5xl font-serif font-bold text-slate-900 mb-8">The Social <span className="text-amber-500 italic">Experience</span></h2>
              <p className="text-slate-600 mb-10 text-xl font-light leading-relaxed">
                Our Global Bar and Snooker Lounge offer a relaxed yet sophisticated atmosphere for networking, unwinding, or competitive play.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-end lg:justify-start">
                <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 flex-1 hover-lift">
                  <Wine className="text-amber-500 mb-4" size={32} />
                  <h4 className="font-bold text-slate-900 mb-2">Global Bar</h4>
                  <p className="text-xs text-slate-500">Premium international spirits and signature cocktails.</p>
                </div>
                <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 flex-1 hover-lift">
                  <Gamepad2 className="text-amber-500 mb-4" size={32} />
                  <h4 className="font-bold text-slate-900 mb-2">Snooker Lounge</h4>
                  <p className="text-xs text-slate-500">Professional tables and comfortable viewing areas.</p>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2 grid grid-cols-2 gap-6 reveal reveal-left">
              <div className="space-y-6">
                <img src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80" className="rounded-[3rem] shadow-xl hover-lift" alt="Bar" />
                <div className="bg-amber-500 h-32 rounded-[3rem] shadow-lg flex items-center justify-center text-white">
                  <Wine size={48} />
                </div>
              </div>
              <div className="pt-12 space-y-6">
                <div className="bg-slate-900 h-32 rounded-[3rem] shadow-lg flex items-center justify-center text-white">
                  <Gamepad2 size={48} />
                </div>
                <img src="https://images.unsplash.com/photo-1609132718484-cc90df3417f8?auto=format&fit=crop&w=600&q=80" className="rounded-[3rem] shadow-xl hover-lift" alt="Snooker" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center reveal reveal-up">
           <div className="bg-slate-900 rounded-[4rem] p-16 md:p-24 relative overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-amber-500/5 z-0"></div>
              <div className="relative z-10">
                <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8">Host Your <span className="text-amber-500 italic">Signature</span> Moment</h2>
                <p className="text-slate-400 text-lg mb-12 max-w-xl mx-auto font-light">Whether it's a quiet evening at the bar or a grand event in our hall, we make it memorable.</p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <Link 
                    to="/contact" 
                    className="bg-amber-500 text-white px-10 py-5 rounded-2xl font-bold hover:bg-white hover:text-amber-600 transition-all shadow-xl active:scale-95 text-center"
                  >
                    Book the Hall
                  </Link>
                  <Link 
                    to="/contact" 
                    className="bg-white/10 text-white border border-white/20 px-10 py-5 rounded-2xl font-bold hover:bg-white/20 transition-all backdrop-blur-md active:scale-95 text-center"
                  >
                    Contact Concierge
                  </Link>
                </div>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};
