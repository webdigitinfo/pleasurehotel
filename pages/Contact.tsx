
import React from 'react';
import { Phone, Mail, MapPin, MessageSquare, Clock, Send, Headset } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { useToast } from '../components/Toast';

export const Contact: React.FC = () => {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast('Message sent successfully! We will get back to you soon.', 'success');
  };

  return (
    <div className="pt-20 bg-white">
      {/* Hero Section with Image */}
      <section className="relative h-[400px] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=80" 
            className="w-full h-full object-cover"
            alt="Lobby Reception"
          />
          <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-[2px]"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <span className="text-amber-500 font-bold uppercase tracking-[0.3em] text-sm mb-4 block animate-fade-in">Concierge & Support</span>
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Contact Us</h1>
          <p className="text-slate-300 text-lg md:text-xl font-light max-w-2xl mx-auto">
            Experience the pinnacle of hospitality. Our dedicated team is available 24/7 to assist with your inquiries and special requests.
          </p>
        </div>
      </section>

      {/* Info Cards Grid */}
      <section className="py-16 -mt-16 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: Location */}
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300">
              <div className="bg-amber-500 text-white p-4 rounded-xl mb-6 shadow-lg shadow-amber-500/20 group-hover:scale-110 transition-transform">
                <MapPin size={28} />
              </div>
              <h3 className="text-xl font-serif font-bold mb-4">Our Address</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">
                {CONTACT_INFO.address}
              </p>
              <button className="text-amber-600 font-bold text-xs uppercase tracking-widest hover:text-slate-900 transition-colors">
                Get Directions
              </button>
            </div>

            {/* Card 2: Communication */}
            <div className="bg-slate-900 p-8 rounded-2xl shadow-xl text-white flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300">
              <div className="bg-amber-500 text-white p-4 rounded-xl mb-6 shadow-lg shadow-amber-500/20 group-hover:scale-110 transition-transform">
                <Headset size={28} />
              </div>
              <h3 className="text-xl font-serif font-bold mb-4">Direct Contact</h3>
              <p className="text-amber-500 font-bold text-lg mb-1">{CONTACT_INFO.phone}</p>
              <p className="text-slate-400 text-sm mb-6">{CONTACT_INFO.email}</p>
              <a 
                href={`https://wa.me/${CONTACT_INFO.whatsapp}`} 
                className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full text-xs font-bold transition-all relative"
              >
                <MessageSquare size={16} />
                <span>WHATSAPP CONCIERGE</span>
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
              </a>
            </div>

            {/* Card 3: Hours */}
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300">
              <div className="bg-amber-500 text-white p-4 rounded-xl mb-6 shadow-lg shadow-amber-500/20 group-hover:scale-110 transition-transform">
                <Clock size={28} />
              </div>
              <h3 className="text-xl font-serif font-bold mb-4">Service Hours</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-2">
                Reception: {CONTACT_INFO.hours}
              </p>
              <p className="text-slate-500 text-sm leading-relaxed">
                Check-in: 2:00 PM | Check-out: 12:00 PM
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-50 rounded-[2.5rem] overflow-hidden shadow-sm border border-slate-100 flex flex-col lg:flex-row">
          {/* Form Left Side */}
          <div className="lg:w-2/5 bg-slate-900 p-12 text-white flex flex-col justify-between">
            <div>
              <h2 className="text-4xl font-serif font-bold mb-6">Send an Inquiry</h2>
              <p className="text-slate-400 mb-12">
                Whether you're planning a wedding in our event hall or looking for a premium suite, we are here to provide personalized assistance.
              </p>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-amber-500">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Call Now</p>
                    <p className="font-bold">{CONTACT_INFO.phone}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-amber-500">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Email Us</p>
                    <p className="font-bold">{CONTACT_INFO.email}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-12 pt-12 border-t border-white/10">
              <p className="text-xs text-slate-500 italic font-light">
                * Our response time is usually within 60 minutes during peak business hours.
              </p>
            </div>
          </div>

          {/* Form Content */}
          <div className="lg:w-3/5 p-12 bg-white">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Your Name</label>
                  <input 
                    required 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full px-5 py-4 rounded-xl border-2 border-slate-100 focus:border-amber-500 outline-none transition-all placeholder:text-slate-300" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Email Address</label>
                  <input 
                    required 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full px-5 py-4 rounded-xl border-2 border-slate-100 focus:border-amber-500 outline-none transition-all placeholder:text-slate-300" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Reason for Inquiry</label>
                <select className="w-full px-5 py-4 rounded-xl border-2 border-slate-100 focus:border-amber-500 outline-none transition-all appearance-none bg-slate-50 cursor-pointer">
                  <option>Room Booking</option>
                  <option>Event Hall Reservation</option>
                  <option>Global Bar Membership</option>
                  <option>Corporate Event</option>
                  <option>Other / Feedback</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Your Message</label>
                <textarea 
                  required 
                  rows={4} 
                  placeholder="How can we assist you today?"
                  className="w-full px-5 py-4 rounded-xl border-2 border-slate-100 focus:border-amber-500 outline-none transition-all placeholder:text-slate-300 resize-none"
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="group w-full md:w-auto bg-slate-900 text-white px-12 py-5 rounded-2xl font-bold hover:bg-amber-500 transition-all shadow-xl active:scale-95 flex items-center justify-center space-x-3"
              >
                <span>SEND MESSAGE</span>
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Enhanced Map Section */}
      <section className="w-full bg-slate-50 pt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="h-[500px] w-full bg-slate-200 rounded-t-[3rem] overflow-hidden shadow-2xl relative border-x-4 border-t-4 border-white">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.948281048623!2d3.243555!3d6.776111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNDYnMzQuMCJOIDPCsDE0JzM2LjgiRQ!5e0!3m2!1sen!2sng!4v1634567890123!5m2!1sen!2sng" 
              className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-1000"
              allowFullScreen={true} 
              loading="lazy"
            ></iframe>
            <div className="absolute top-8 left-8 bg-white p-6 rounded-2xl shadow-2xl border border-slate-100 hidden md:block max-w-xs animate-fade-in-up">
              <h4 className="font-serif font-bold text-slate-900 mb-2">Visit Us</h4>
              <p className="text-slate-500 text-sm mb-4 leading-relaxed">{CONTACT_INFO.address}</p>
              <div className="flex gap-2">
                <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider">Free Parking</span>
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider">24/7 Access</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
