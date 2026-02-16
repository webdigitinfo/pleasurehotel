
import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { 
  BarChart3, Users, BedDouble, CalendarCheck, 
  Plus, Search, LogOut, Settings, Trash2, Edit2
} from 'lucide-react';
import { useApp } from '../../AppContext';
import { RoomCategory } from '../../types';

export const AdminDashboard: React.FC = () => {
  const { isAdmin, logout, bookings, rooms, deleteRoom } = useApp();
  const [activeTab, setActiveTab] = useState<'stats' | 'bookings' | 'rooms'>('stats');

  if (!isAdmin) return <Navigate to="/admin/login" />;

  const totalRevenue = bookings.filter(b => b.status === 'confirmed').reduce((acc, b) => acc + b.totalPrice, 0);

  return (
    <div className="pt-24 min-h-screen bg-slate-100 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Admin Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6 bg-white p-8 rounded-2xl shadow-sm">
          <div>
            <h1 className="text-3xl font-serif font-bold text-slate-900">Pleasure Admin Central</h1>
            <p className="text-slate-500">Welcome back, Manager. You have {bookings.length} total activities.</p>
          </div>
          <button 
            onClick={logout}
            className="flex items-center space-x-2 text-red-500 hover:bg-red-50 px-6 py-2 rounded-lg font-bold transition-all"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar Tabs */}
          <div className="space-y-2">
            <button 
              onClick={() => setActiveTab('stats')}
              className={`w-full flex items-center space-x-3 px-6 py-4 rounded-xl font-bold transition-all ${activeTab === 'stats' ? 'bg-amber-500 text-white shadow-lg' : 'bg-white text-slate-500 hover:bg-slate-50'}`}
            >
              <BarChart3 size={20} />
              <span>Overview</span>
            </button>
            <button 
              onClick={() => setActiveTab('bookings')}
              className={`w-full flex items-center space-x-3 px-6 py-4 rounded-xl font-bold transition-all ${activeTab === 'bookings' ? 'bg-amber-500 text-white shadow-lg' : 'bg-white text-slate-500 hover:bg-slate-50'}`}
            >
              <CalendarCheck size={20} />
              <span>Bookings</span>
            </button>
            <button 
              onClick={() => setActiveTab('rooms')}
              className={`w-full flex items-center space-x-3 px-6 py-4 rounded-xl font-bold transition-all ${activeTab === 'rooms' ? 'bg-amber-500 text-white shadow-lg' : 'bg-white text-slate-500 hover:bg-slate-50'}`}
            >
              <BedDouble size={20} />
              <span>Manage Rooms</span>
            </button>
          </div>

          {/* Tab Content */}
          <div className="lg:col-span-3">
            
            {activeTab === 'stats' && (
              <div className="animate-fade-in space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                    <p className="text-slate-400 text-xs font-bold uppercase mb-2">Total Revenue</p>
                    <h3 className="text-3xl font-serif font-bold text-slate-900">₦{totalRevenue.toLocaleString()}</h3>
                    <div className="mt-4 text-green-500 text-sm font-bold">+12% from last month</div>
                  </div>
                  <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                    <p className="text-slate-400 text-xs font-bold uppercase mb-2">Total Guests</p>
                    <h3 className="text-3xl font-serif font-bold text-slate-900">{bookings.length}</h3>
                    <div className="mt-4 text-amber-500 text-sm font-bold">4 active right now</div>
                  </div>
                  <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                    <p className="text-slate-400 text-xs font-bold uppercase mb-2">Occupancy</p>
                    <h3 className="text-3xl font-serif font-bold text-slate-900">76%</h3>
                    <div className="mt-4 text-blue-500 text-sm font-bold">Above city average</div>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-2xl shadow-sm">
                  <h4 className="text-xl font-bold mb-6">Recent Bookings</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="text-slate-400 text-xs uppercase tracking-widest border-b border-slate-100">
                          <th className="py-4">Guest</th>
                          <th className="py-4">Room</th>
                          <th className="py-4">Date</th>
                          <th className="py-4 text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        {bookings.slice(-5).reverse().map(b => (
                          <tr key={b.id} className="border-b border-slate-50 hover:bg-slate-50">
                            <td className="py-4 font-bold">{b.guestName}</td>
                            <td className="py-4 text-slate-500 text-sm">{rooms.find(r => r.id === b.roomId)?.name}</td>
                            <td className="py-4 text-slate-500 text-sm">{new Date(b.createdAt).toLocaleDateString()}</td>
                            <td className="py-4 text-right font-bold">₦{b.totalPrice.toLocaleString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'bookings' && (
              <div className="animate-fade-in bg-white p-8 rounded-2xl shadow-sm">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl font-serif font-bold">Master Booking List</h2>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input type="text" placeholder="Search reference..." className="pl-10 pr-4 py-2 border rounded-lg focus:ring-1 focus:ring-amber-500 outline-none" />
                  </div>
                </div>
                <div className="overflow-x-auto">
                   <table className="w-full text-left">
                    <thead className="bg-slate-50">
                      <tr className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                        <th className="px-4 py-4">Ref ID</th>
                        <th className="px-4 py-4">Guest</th>
                        <th className="px-4 py-4">Phone</th>
                        <th className="px-4 py-4">Check-in</th>
                        <th className="px-4 py-4">Status</th>
                        <th className="px-4 py-4 text-right">Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.map(b => (
                        <tr key={b.id} className="border-b hover:bg-slate-50">
                          <td className="px-4 py-4 font-mono text-sm">{b.referenceId}</td>
                          <td className="px-4 py-4 font-bold">{b.guestName}</td>
                          <td className="px-4 py-4 text-sm">{b.phone}</td>
                          <td className="px-4 py-4 text-sm">{new Date(b.checkIn).toLocaleString()}</td>
                          <td className="px-4 py-4">
                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${b.status === 'confirmed' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                              {b.status}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-right font-bold text-amber-600">₦{b.totalPrice.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                   </table>
                </div>
              </div>
            )}

            {activeTab === 'rooms' && (
              <div className="animate-fade-in space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-serif font-bold">Inventory Management</h2>
                  <button className="flex items-center space-x-2 bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-amber-500 transition-all shadow-lg">
                    <Plus size={18} />
                    <span>Add New Room</span>
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {rooms.map(room => (
                    <div key={room.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex gap-6">
                      <img src={room.image} className="w-24 h-24 rounded-xl object-cover" />
                      <div className="flex-grow">
                        <h4 className="font-bold text-lg">{room.name}</h4>
                        <div className="flex items-center space-x-2 text-xs text-slate-400 mb-4">
                          <span className="bg-slate-100 px-2 py-0.5 rounded">{room.category}</span>
                          <span>•</span>
                          <span>{room.totalRooms} Units</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-amber-500 text-lg">₦{room.price.toLocaleString()}</span>
                          <div className="flex gap-2">
                            <button className="p-2 text-slate-400 hover:text-blue-500"><Edit2 size={18} /></button>
                            <button onClick={() => deleteRoom(room.id)} className="p-2 text-slate-400 hover:text-red-500"><Trash2 size={18} /></button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};
