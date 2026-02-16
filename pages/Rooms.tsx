
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Check, Info, Search, Filter, X, Calendar, AlertCircle } from 'lucide-react';
import { useApp } from '../AppContext';
import { RoomCategory, Room } from '../types';

export const Rooms: React.FC = () => {
  const { rooms, getAvailableRoomsCount } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  
  // Modal State
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [inspectedRoom, setInspectedRoom] = useState<Room | null>(null);

  const categories = ['All', ...Object.values(RoomCategory)];

  const filteredRooms = useMemo(() => {
    return rooms.filter(room => {
      const matchesSearch = room.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           room.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' || room.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [rooms, searchQuery, activeCategory]);

  const handleCheckAvailability = (room: Room) => {
    setInspectedRoom(room);
    setShowStatusModal(true);
  };

  const availableCount = inspectedRoom ? getAvailableRoomsCount(inspectedRoom.id) : 0;
  const occupancyPercentage = inspectedRoom ? (availableCount / inspectedRoom.totalRooms) * 100 : 0;

  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Header */}
      <section className="bg-slate-900 text-white py-24 px-4 text-center overflow-hidden">
        <h1 className="text-6xl font-serif font-bold mb-6 reveal reveal-up">Our Accommodations</h1>
        <p className="text-slate-400 max-w-2xl mx-auto italic font-light text-xl reveal reveal-up delay-100">
          "Where every stay becomes a masterpiece of comfort and class."
        </p>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-20 z-40 bg-white/90 backdrop-blur-xl border-b border-slate-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="relative w-full md:w-[450px] group reveal reveal-left">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-amber-500 transition-colors" size={20} />
              <input
                type="text"
                placeholder="Search premium rooms..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-16 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-amber-500/10 focus:border-amber-500 transition-all text-slate-900"
              />
            </div>

            <div className="flex items-center gap-3 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto scrollbar-hide reveal reveal-right">
              {categories.map((cat, i) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-8 py-3 rounded-full border text-[10px] font-bold uppercase tracking-[0.2em] whitespace-nowrap transition-all ${
                    activeCategory === cat 
                    ? 'bg-slate-900 border-slate-900 text-white shadow-xl scale-105' 
                    : 'bg-white border-slate-200 text-slate-500 hover:border-amber-500 hover:text-amber-600'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Room Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {filteredRooms.map((room, idx) => (
              <div key={room.id} className={`flex flex-col lg:flex-row gap-20 items-center reveal ${idx % 2 !== 0 ? 'lg:flex-row-reverse reveal-right' : 'reveal-left'}`}>
                <div className="w-full lg:w-1/2 h-[550px] rounded-[3rem] overflow-hidden shadow-2xl relative group border-[12px] border-slate-50 hover-lift">
                  <img src={room.image} className="w-full h-full object-cover img-zoom-hover" alt={room.name} />
                  <div className="absolute top-8 left-8 bg-slate-900 text-white px-8 py-3 rounded-full font-bold text-lg shadow-2xl border border-white/10">
                    ₦{room.price.toLocaleString()}{room.isPerHour ? '/hr' : '/night'}
                  </div>
                </div>
                <div className="w-full lg:w-1/2">
                  <span className="inline-block px-4 py-1.5 bg-amber-100 text-amber-700 rounded-lg font-bold uppercase tracking-[0.25em] text-[10px] mb-6">
                    {room.category}
                  </span>
                  <h2 className="text-5xl font-serif font-bold mb-8 text-slate-900 leading-tight">{room.name}</h2>
                  <p className="text-slate-600 text-xl mb-10 leading-relaxed font-light">{room.description}</p>
                  
                  <div className="grid grid-cols-2 gap-6 mb-12">
                    {room.amenities.slice(0, 4).map((amenity, i) => (
                      <div key={amenity} className={`flex items-center text-slate-700 bg-slate-50 p-4 rounded-2xl border border-slate-100 hover:bg-white hover:shadow-md transition-all delay-${i * 100}`}>
                        <div className="bg-amber-100 p-2 rounded-lg mr-4">
                           <Check className="text-amber-600" size={18} />
                        </div>
                        <span className="font-bold text-sm tracking-wide">{amenity}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-6">
                    <Link 
                      to="/book" 
                      state={{ selectedRoomId: room.id }}
                      className="bg-slate-900 text-white px-12 py-6 rounded-2xl font-bold text-lg text-center hover:bg-amber-500 transition-all flex-grow shadow-2xl active:scale-95 flex items-center justify-center gap-3 group"
                    >
                      <span>Reserve Suite</span>
                      <Calendar size={20} className="group-hover:rotate-12 transition-transform" />
                    </Link>
                    <button 
                      onClick={() => handleCheckAvailability(room)}
                      className="border-2 border-slate-200 px-10 py-6 rounded-2xl font-bold hover:bg-slate-50 hover:border-slate-900 transition-all text-slate-700 active:scale-95 flex items-center justify-center gap-3"
                    >
                      <Info size={20} />
                      <span>Availability</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Availability Modal with Shimmer */}
      {showStatusModal && inspectedRoom && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/80 backdrop-blur-xl animate-fade-in"
            onClick={() => setShowStatusModal(false)}
          ></div>
          
          <div className="relative bg-white w-full max-w-xl rounded-[3rem] shadow-2xl overflow-hidden animate-scale-in">
            <div className="bg-slate-50 p-10 flex justify-between items-center border-b border-slate-100">
              <div>
                <h3 className="text-3xl font-serif font-bold text-slate-900">Real-Time Status</h3>
                <p className="text-slate-500 text-sm font-bold uppercase tracking-widest mt-2">{inspectedRoom.name}</p>
              </div>
              <button 
                onClick={() => setShowStatusModal(false)}
                className="p-4 bg-white rounded-full text-slate-400 hover:text-slate-900 shadow-xl border border-slate-100 transition-all hover:rotate-90"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-12 text-center relative overflow-hidden">
              {/* Massive Bold Number with Shimmer */}
              <div className="relative inline-block mb-10">
                <svg className="w-56 h-56 -rotate-90">
                  <circle cx="112" cy="112" r="104" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-100" />
                  <circle 
                    cx="112" cy="112" r="104" stroke="currentColor" strokeWidth="12" fill="transparent" 
                    strokeDasharray={653.45}
                    strokeDashoffset={653.45 - (653.45 * occupancyPercentage) / 100}
                    className={`transition-all duration-1000 ease-out ${availableCount > 0 ? 'text-amber-500' : 'text-red-500'}`}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-8xl font-serif font-bold text-slate-900 leading-none">{availableCount}</span>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-[0.3em] mt-2">Active Units</span>
                </div>
                {availableCount > 0 && <div className="absolute inset-0 rounded-full shimmer opacity-30 pointer-events-none"></div>}
              </div>

              <div className="space-y-4 mb-12">
                {availableCount > 0 ? (
                  <div className="animate-fade-in">
                    <div className="inline-flex items-center gap-3 bg-green-50 text-green-700 px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest border border-green-100 mb-4">
                      <Check size={14} /> Immediate Check-in Available
                    </div>
                    <h4 className="text-2xl font-bold text-slate-900">Secure This Experience</h4>
                    <p className="text-slate-500 text-lg font-light max-w-sm mx-auto mt-2">
                      Your selection is currently in inventory. We recommend booking now to lock in this rate.
                    </p>
                  </div>
                ) : (
                  <div className="animate-fade-in">
                    <div className="inline-flex items-center gap-3 bg-red-50 text-red-700 px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest border border-red-100 mb-4">
                      <AlertCircle size={14} /> Capacity Reached
                    </div>
                    <h4 className="text-2xl font-bold text-slate-900">Fully Reserved</h4>
                    <p className="text-slate-500 text-lg font-light max-w-sm mx-auto mt-2">
                      This room category is currently fully occupied. Please explore our other luxury suites.
                    </p>
                  </div>
                )}
              </div>

              {availableCount > 0 ? (
                <Link 
                  to="/book" 
                  state={{ selectedRoomId: inspectedRoom.id }}
                  className="block w-full bg-slate-900 text-white py-6 rounded-[2rem] font-bold text-xl hover:bg-amber-500 transition-all shadow-2xl active:scale-95 transform"
                >
                  Book This Suite Now
                </Link>
              ) : (
                <button 
                  onClick={() => setShowStatusModal(false)}
                  className="w-full bg-slate-100 text-slate-900 py-6 rounded-[2rem] font-bold text-xl hover:bg-slate-200 transition-all"
                >
                  View Alternatives
                </button>
              )}
            </div>
            
            <div className="bg-slate-50 p-8 text-center text-[10px] font-bold text-slate-400 uppercase tracking-[0.4em]">
              Pleasure Hotel Verified Inventory System
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
