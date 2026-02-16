
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Hotel, Lock, ShieldAlert } from 'lucide-react';
import { useApp } from '../../AppContext';
import { useToast } from '../../components/Toast';

export const AdminLogin: React.FC = () => {
  const [password, setPassword] = useState('');
  const { login } = useApp();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(password)) {
      toast('Welcome to Dashboard', 'success');
      navigate('/admin');
    } else {
      toast('Invalid credentials', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="bg-amber-500 p-8 text-center text-white">
            <div className="inline-block p-3 rounded-2xl bg-white/20 mb-4">
              <Hotel size={32} />
            </div>
            <h1 className="text-2xl font-serif font-bold tracking-widest uppercase">Admin Staff Access</h1>
          </div>
          
          <form onSubmit={handleSubmit} className="p-8 space-y-6 bg-white">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-slate-700 text-xs font-bold uppercase tracking-widest px-1">
                <ShieldAlert size={14} className="text-amber-500" />
                <span>Security Clearance Required</span>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400">
                  <Lock size={18} />
                </div>
                <input 
                  type="password"
                  placeholder="Enter access code"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-300 bg-white text-slate-900 outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all shadow-sm"
                  required
                />
              </div>
              <p className="text-xs text-slate-500 italic">Hint: Use "admin123" for demo purposes.</p>
            </div>

            <button 
              type="submit"
              className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-amber-500 transition-all transform active:scale-[0.98] shadow-lg"
            >
              Access Dashboard
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
