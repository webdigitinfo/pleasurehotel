
import React, { useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Download, Printer, Home, MapPin, Phone } from 'lucide-react';
import { useApp } from '../AppContext';
import { CONTACT_INFO } from '../constants';

export const Confirmation: React.FC = () => {
  const { id } = useParams();
  const { bookings, rooms } = useApp();
  const invoiceRef = useRef<HTMLDivElement>(null);

  const booking = bookings.find(b => b.id === id);
  const room = rooms.find(r => r.id === booking?.roomId);

  if (!booking || !room) return <div>Booking not found.</div>;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        
        {/* Success Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="bg-green-100 text-green-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} />
          </div>
          <h1 className="text-4xl font-serif font-bold text-slate-900 mb-2">Booking Confirmed!</h1>
          <p className="text-slate-500">Reference ID: <span className="font-bold text-slate-900">{booking.referenceId}</span></p>
          <p className="text-slate-500 mt-2">A confirmation email has been sent to {booking.email}</p>
        </div>

        {/* Invoice Card */}
        <div 
          ref={invoiceRef}
          className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200 print:shadow-none print:border-none"
        >
          {/* Invoice Header */}
          <div className="bg-slate-900 text-white p-12 flex flex-col md:flex-row justify-between items-start gap-8">
            <div>
              <h2 className="text-3xl font-serif font-bold text-amber-500 mb-4 tracking-widest">PLEASURE HOTEL</h2>
              <div className="text-sm text-slate-400 space-y-1">
                <p className="flex items-center"><MapPin size={12} className="mr-2" /> {CONTACT_INFO.address}</p>
                <p className="flex items-center"><Phone size={12} className="mr-2" /> {CONTACT_INFO.phone}</p>
              </div>
            </div>
            <div className="text-right">
              <h3 className="text-4xl font-light uppercase tracking-tighter mb-2">Invoice</h3>
              <p className="text-slate-400">Date: {new Date(booking.createdAt).toLocaleDateString()}</p>
              <p className="text-amber-500 font-bold mt-2">Ref: {booking.referenceId}</p>
            </div>
          </div>

          <div className="p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Guest Information</h4>
                <div className="space-y-1">
                  <p className="font-bold text-xl">{booking.guestName}</p>
                  <p className="text-slate-500">{booking.email}</p>
                  <p className="text-slate-500">{booking.phone}</p>
                </div>
              </div>
              <div className="md:text-right">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Booking Details</h4>
                <div className="space-y-1">
                  <p className="font-bold">{room.name}</p>
                  <p className="text-slate-500">Check-in: {new Date(booking.checkIn).toLocaleString()}</p>
                  <p className="text-slate-500">Check-out: {new Date(booking.checkOut).toLocaleString()}</p>
                </div>
              </div>
            </div>

            <table className="w-full mb-12">
              <thead className="border-b border-slate-100">
                <tr className="text-left">
                  <th className="py-4 font-serif font-bold">Item Description</th>
                  <th className="py-4 font-serif font-bold text-right">Quantity</th>
                  <th className="py-4 font-serif font-bold text-right">Price</th>
                </tr>
              </thead>
              <tbody className="border-b border-slate-100">
                <tr>
                  <td className="py-6">
                    <p className="font-bold">{room.name} Stay</p>
                    <p className="text-xs text-slate-400">{room.category} service</p>
                  </td>
                  <td className="py-6 text-right">1</td>
                  <td className="py-6 text-right">₦{booking.totalPrice.toLocaleString()}</td>
                </tr>
              </tbody>
            </table>

            <div className="flex flex-col items-end gap-2">
              <div className="w-full md:w-64 space-y-2">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal</span>
                  <span>₦{booking.totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Tax (7.5%)</span>
                  <span>₦0.00</span>
                </div>
                <div className="flex justify-between text-2xl font-serif font-bold text-slate-900 pt-4 border-t border-slate-100">
                  <span>Total Paid</span>
                  <span className="text-amber-500">₦{booking.totalPrice.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="mt-20 text-center text-slate-400 text-xs">
              <p>Thank you for choosing Pleasure Hotel. Have a pleasant stay!</p>
              <p className="mt-2 italic">This is a computer-generated invoice.</p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center print:hidden">
          <button 
            onClick={handlePrint}
            className="flex items-center justify-center space-x-2 bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-xl"
          >
            <Printer size={18} />
            <span>Print Invoice</span>
          </button>
          <button className="flex items-center justify-center space-x-2 bg-amber-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-amber-600 transition-all shadow-xl">
            <Download size={18} />
            <span>Download PDF</span>
          </button>
          <Link 
            to="/"
            className="flex items-center justify-center space-x-2 border-2 border-slate-200 px-8 py-4 rounded-xl font-bold hover:bg-slate-100 transition-all"
          >
            <Home size={18} />
            <span>Back to Home</span>
          </Link>
        </div>

      </div>
    </div>
  );
};
