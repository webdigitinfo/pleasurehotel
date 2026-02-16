
import React, { useState, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Calendar as CalendarIcon, Users, Clock, CreditCard, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { useApp } from '../AppContext';
import { RoomCategory } from '../types';
import { useToast } from '../components/Toast';

// --- Helper Components ---

const CalendarGrid: React.FC<{
  selectedIn: Date | null;
  selectedOut: Date | null;
  onSelect: (date: Date) => void;
  isRange: boolean;
}> = ({ selectedIn, selectedOut, onSelect, isRange }) => {
  const [viewDate, setViewDate] = useState(new Date());
  
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const daysInMonth = useMemo(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    
    const arr = [];
    for (let i = 0; i < firstDay; i++) arr.push(null);
    for (let i = 1; i <= totalDays; i++) arr.push(new Date(year, month, i));
    return arr;
  }, [viewDate]);

  const changeMonth = (offset: number) => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + offset, 1));
  };

  const isToday = (d: Date) => {
    const today = new Date();
    return d.getDate() === today.getDate() && d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear();
  };

  const isSelected = (d: Date) => {
    return (selectedIn && d.getTime() === selectedIn.getTime()) || (selectedOut && d.getTime() === selectedOut.getTime());
  };

  const isInRange = (d: Date) => {
    if (!selectedIn || !selectedOut) return false;
    return d.getTime() > selectedIn.getTime() && d.getTime() < selectedOut.getTime();
  };

  const isPast = (d: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return d.getTime() < today.getTime();
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
      <div className="flex items-center justify-between p-4 bg-slate-50 border-b border-slate-200">
        <button onClick={() => changeMonth(-1)} className="p-2 hover:bg-white rounded-full transition-colors"><ChevronLeft size={20} /></button>
        <h4 className="font-serif font-bold text-slate-900">{monthNames[viewDate.getMonth()]} {viewDate.getFullYear()}</h4>
        <button onClick={() => changeMonth(1)} className="p-2 hover:bg-white rounded-full transition-colors"><ChevronRight size={20} /></button>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-7 mb-2">
          {days.map(d => <div key={d} className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">{d}</div>)}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {daysInMonth.map((date, i) => {
            if (!date) return <div key={`empty-${i}`} className="h-10" />;
            const past = isPast(date);
            const active = isSelected(date);
            const ranged = isInRange(date);
            
            return (
              <button
                key={date.toISOString()}
                disabled={past}
                onClick={() => onSelect(date)}
                className={`h-10 w-full rounded-lg text-sm font-medium transition-all relative flex items-center justify-center
                  ${past ? 'text-slate-200 cursor-not-allowed' : 'text-slate-700 hover:bg-amber-100'}
                  ${active ? 'bg-amber-500 text-white hover:bg-amber-600 shadow-md z-10' : ''}
                  ${ranged ? 'bg-amber-50 text-amber-700' : ''}
                  ${isToday(date) && !active ? 'border border-amber-500 text-amber-600' : ''}
                `}
              >
                {date.getDate()}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const BookingEngine: React.FC = () => {
  const { rooms, addBooking, bookings } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();

  const [step, setStep] = useState(1);
  const [selectedRoomId, setSelectedRoomId] = useState(location.state?.selectedRoomId || '');
  
  // Refined Date State
  const [dateIn, setDateIn] = useState<Date | null>(null);
  const [dateOut, setDateOut] = useState<Date | null>(null);
  const [startTime, setStartTime] = useState('14:00');
  
  const [hours, setHours] = useState(1);
  const [guestDetails, setGuestDetails] = useState({ name: '', email: '', phone: '' });

  const selectedRoom = rooms.find(r => r.id === selectedRoomId);
  const isShortlet = selectedRoom?.category === RoomCategory.SHORTLET;

  const nightsCount = useMemo(() => {
    if (dateIn && dateOut && !isShortlet) {
      const diffTime = Math.abs(dateOut.getTime() - dateIn.getTime());
      return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    }
    return 1;
  }, [dateIn, dateOut, isShortlet]);

  const calculateTotal = () => {
    if (!selectedRoom) return 0;
    if (isShortlet) return selectedRoom.price * hours;
    return selectedRoom.price * nightsCount;
  };

  const handleDateSelect = (date: Date) => {
    if (isShortlet) {
      setDateIn(date);
      return;
    }

    if (!dateIn || (dateIn && dateOut)) {
      setDateIn(date);
      setDateOut(null);
    } else if (date.getTime() > dateIn.getTime()) {
      setDateOut(date);
    } else {
      setDateIn(date);
      setDateOut(null);
    }
  };

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRoom || !dateIn) return;

    const booking = addBooking({
      roomId: selectedRoomId,
      guestName: guestDetails.name,
      email: guestDetails.email,
      phone: guestDetails.phone,
      checkIn: dateIn.toISOString(),
      checkOut: isShortlet 
        ? new Date(dateIn.getTime() + hours * 60 * 60 * 1000).toISOString() 
        : (dateOut || dateIn).toISOString(),
      totalPrice: calculateTotal(),
      status: 'confirmed'
    });

    toast('Booking confirmed! Generating your invoice...', 'success');
    setTimeout(() => navigate(`/confirmation/${booking.id}`), 1500);
  };

  return (
    <div className="pt-24 min-h-screen bg-slate-50 pb-20">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Progress Bar */}
        <div className="flex items-center justify-center mb-12">
          {[1, 2, 3].map(i => (
            <React.Fragment key={i}>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm transition-all shadow-sm ${step >= i ? 'bg-slate-900 text-white' : 'bg-white text-slate-400 border border-slate-200'}`}>
                {i === 1 && step > 1 ? <Check size={18} /> : i}
              </div>
              {i < 3 && <div className={`w-16 md:w-24 h-0.5 mx-2 transition-all ${step > i ? 'bg-slate-900' : 'bg-slate-200'}`}></div>}
            </React.Fragment>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
              
              {step === 1 && (
                <div className="p-8 animate-fade-in">
                  <div className="mb-8">
                    <h2 className="text-3xl font-serif font-bold text-slate-900 mb-2">Select Your Suite</h2>
                    <p className="text-slate-500">Choose the perfect space for your pleasure and comfort.</p>
                  </div>
                  <div className="grid grid-cols-1 gap-6">
                    {rooms.map(room => (
                      <div 
                        key={room.id}
                        onClick={() => setSelectedRoomId(room.id)}
                        className={`group relative overflow-hidden p-6 border-2 rounded-2xl cursor-pointer transition-all flex flex-col md:flex-row items-center gap-6 ${selectedRoomId === room.id ? 'border-amber-500 bg-amber-50/50 shadow-inner' : 'border-slate-100 hover:border-amber-200 bg-white hover:shadow-md'}`}
                      >
                        <div className="w-full md:w-32 h-32 rounded-xl overflow-hidden shrink-0 shadow-sm">
                          <img src={room.image} className="w-full h-full object-cover transition-transform group-hover:scale-110" alt={room.name} />
                        </div>
                        <div className="flex-grow text-center md:text-left">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600 bg-amber-100 px-2 py-0.5 rounded mb-2 inline-block">
                            {room.category}
                          </span>
                          <h4 className="font-serif font-bold text-xl text-slate-900 mb-1">{room.name}</h4>
                          <p className="text-slate-500 text-xs line-clamp-1">{room.description}</p>
                        </div>
                        <div className="text-center md:text-right shrink-0">
                          <p className="text-xl font-bold text-slate-900">₦{room.price.toLocaleString()}</p>
                          <p className="text-xs text-slate-400 font-medium">{room.isPerHour ? 'per hour' : 'per night'}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button 
                    disabled={!selectedRoomId}
                    onClick={() => setStep(2)}
                    className="w-full mt-10 bg-slate-900 text-white py-5 rounded-2xl font-bold disabled:opacity-50 hover:bg-amber-500 transition-all shadow-xl flex items-center justify-center gap-2"
                  >
                    <span>Choose Dates</span>
                    <ChevronRight size={20} />
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="p-8 animate-fade-in">
                  <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                      <h2 className="text-3xl font-serif font-bold text-slate-900 mb-2">
                        {isShortlet ? 'When are you arriving?' : 'Pick your dates'}
                      </h2>
                      <p className="text-slate-500">
                        {isShortlet ? 'Shortlets are available for quick transits.' : 'Minimum stay is 1 night for suites.'}
                      </p>
                    </div>
                    {dateIn && dateOut && !isShortlet && (
                      <div className="bg-amber-100 text-amber-700 px-4 py-2 rounded-xl font-bold text-sm border border-amber-200 animate-bounce-in">
                        {nightsCount} {nightsCount === 1 ? 'Night' : 'Nights'} Stay
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <CalendarGrid 
                        selectedIn={dateIn} 
                        selectedOut={dateOut} 
                        onSelect={handleDateSelect} 
                        isRange={!isShortlet} 
                      />
                    </div>
                    <div className="space-y-6">
                      <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest block mb-4">Current Selection</label>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-slate-600 text-sm">{isShortlet ? 'Arrival Date:' : 'Check-In:'}</span>
                            <span className="font-bold text-slate-900">{dateIn ? dateIn.toLocaleDateString() : '—'}</span>
                          </div>
                          {!isShortlet && (
                            <div className="flex items-center justify-between">
                              <span className="text-slate-600 text-sm">Check-Out:</span>
                              <span className="font-bold text-slate-900">{dateOut ? dateOut.toLocaleDateString() : '—'}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {isShortlet && (
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-700 uppercase tracking-widest flex items-center gap-2">
                              <Clock size={14} className="text-amber-500" /> Arrival Time
                            </label>
                            <input 
                              type="time" 
                              value={startTime}
                              onChange={(e) => setStartTime(e.target.value)}
                              className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 font-bold focus:ring-2 focus:ring-amber-500/20 outline-none" 
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Stay Duration</label>
                            <select 
                              value={hours}
                              onChange={(e) => setHours(Number(e.target.value))}
                              className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 font-bold focus:ring-2 focus:ring-amber-500/20 outline-none cursor-pointer"
                            >
                              {[1,2,3,4,5,6,12].map(h => <option key={h} value={h}>{h} Hour{h>1?'s':''}</option>)}
                            </select>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-4 mt-10">
                    <button onClick={() => setStep(1)} className="px-8 py-5 font-bold text-slate-500 hover:text-slate-900 transition-colors">Back</button>
                    <button 
                      disabled={!dateIn || (!isShortlet && !dateOut)}
                      onClick={() => setStep(3)}
                      className="flex-grow bg-slate-900 text-white py-5 rounded-2xl font-bold disabled:opacity-50 hover:bg-amber-500 transition-all shadow-xl"
                    >
                      Continue to Details
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <form onSubmit={handleBooking} className="p-8 animate-fade-in">
                  <div className="mb-8">
                    <h2 className="text-3xl font-serif font-bold text-slate-900 mb-2">Confirm Your Details</h2>
                    <p className="text-slate-500">Provide your contact information for the reservation.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Guest Name</label>
                      <input 
                        required
                        type="text" 
                        value={guestDetails.name}
                        onChange={(e) => setGuestDetails({...guestDetails, name: e.target.value})}
                        placeholder="e.g. Samuel Adekunle"
                        className="w-full px-5 py-4 rounded-xl border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all placeholder:text-slate-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Phone Number</label>
                      <input 
                        required
                        type="tel" 
                        value={guestDetails.phone}
                        onChange={(e) => setGuestDetails({...guestDetails, phone: e.target.value})}
                        placeholder="+234..."
                        className="w-full px-5 py-4 rounded-xl border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all placeholder:text-slate-300"
                      />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Email Address</label>
                      <input 
                        required
                        type="email" 
                        value={guestDetails.email}
                        onChange={(e) => setGuestDetails({...guestDetails, email: e.target.value})}
                        placeholder="samuel@example.com"
                        className="w-full px-5 py-4 rounded-xl border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all placeholder:text-slate-300"
                      />
                    </div>
                  </div>
                  <div className="flex gap-4 mt-12">
                    <button type="button" onClick={() => setStep(2)} className="px-8 py-5 font-bold text-slate-500 hover:text-slate-900 transition-colors">Back</button>
                    <button 
                      type="submit"
                      className="flex-grow bg-amber-500 text-white py-5 rounded-2xl font-bold hover:bg-slate-900 transition-all shadow-2xl active:scale-[0.98]"
                    >
                      Complete Reservation
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Sidebar Summary Area */}
          <div className="lg:col-span-4">
            <div className="bg-slate-900 text-white rounded-3xl p-8 sticky top-28 shadow-2xl overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
              
              <h3 className="text-xl font-serif font-bold mb-8 border-b border-white/10 pb-4 flex items-center gap-2">
                <CalendarIcon size={20} className="text-amber-500" />
                Booking Summary
              </h3>

              {selectedRoom ? (
                <div className="space-y-8 relative z-10">
                  <div className="flex gap-4">
                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-white/10">
                      <img src={selectedRoom.image} className="w-full h-full object-cover" alt="" />
                    </div>
                    <div>
                      <p className="font-bold text-white leading-tight">{selectedRoom.name}</p>
                      <p className="text-[10px] text-amber-500 font-bold uppercase tracking-widest mt-1">{selectedRoom.category}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400">Arriving:</span>
                      <span className="font-bold">{dateIn ? dateIn.toLocaleDateString() : '—'}</span>
                    </div>
                    {!isShortlet ? (
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-400">Departing:</span>
                        <span className="font-bold">{dateOut ? dateOut.toLocaleDateString() : '—'}</span>
                      </div>
                    ) : (
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-400">Arrival Time:</span>
                        <span className="font-bold">{startTime}</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400">Duration:</span>
                      <span className="font-bold text-amber-500">
                        {isShortlet ? `${hours} Hours` : `${nightsCount} Nights`}
                      </span>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/10 mt-6">
                    <div className="flex justify-between items-end">
                      <span className="text-slate-400 font-medium">Grand Total:</span>
                      <div className="text-right">
                        <p className="text-3xl font-serif font-bold text-white">₦{calculateTotal().toLocaleString()}</p>
                        <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mt-1">Inclusive of VAT</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center gap-3">
                    <CreditCard className="text-amber-500" size={20} />
                    <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest leading-relaxed">
                      Instant Confirmation <br /> Secure Online Payment
                    </p>
                  </div>
                </div>
              ) : (
                <div className="py-20 text-center">
                  <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                    <ChevronLeft className="text-slate-700" size={32} />
                  </div>
                  <p className="text-slate-500 italic text-sm">Select a room to see your pricing breakdown.</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
