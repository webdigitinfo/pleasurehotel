
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Hotel } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => setIsOpen(false), [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Rooms', path: '/rooms' },
    { name: 'Facilities', path: '/facilities' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  const isHomePage = location.pathname === '/';
  const navBgClass = (isHomePage && !scrolled) 
    ? 'bg-transparent py-8' 
    : 'bg-slate-900/95 backdrop-blur-xl shadow-2xl py-4';

  return (
    <nav className={`fixed w-full z-[100] transition-all duration-700 ease-in-out ${navBgClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="bg-amber-500 p-2 rounded-xl transition-transform group-hover:rotate-12">
              <Hotel className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-serif font-bold text-white tracking-widest group-hover:text-amber-500 transition-colors">PLEASURE HOTEL</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-[10px] font-bold tracking-[0.25em] uppercase transition-all hover:text-amber-500 relative py-2 group ${
                  location.pathname === link.path ? 'text-amber-500' : 'text-white'
                }`}
              >
                {link.name}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-amber-500 transition-all duration-300 ${location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </Link>
            ))}
            <Link
              to="/book"
              className="bg-amber-500 hover:bg-white hover:text-amber-600 text-white px-8 py-3.5 rounded-full font-bold text-xs tracking-widest transition-all transform hover:scale-105 shadow-xl active:scale-95"
            >
              BOOK NOW
            </Link>
          </div>

          {/* Mobile Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-white p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={`md:hidden absolute w-full bg-slate-900/98 backdrop-blur-2xl transition-all duration-500 ease-in-out overflow-hidden ${isOpen ? 'max-h-screen opacity-100 border-t border-white/5' : 'max-h-0 opacity-0'}`}>
        <div className="px-6 py-12 space-y-4 text-center">
          {navLinks.map((link, i) => (
            <Link
              key={link.path}
              to={link.path}
              style={{ transitionDelay: `${i * 50}ms` }}
              className={`block py-6 text-lg font-bold tracking-widest uppercase border-b border-white/5 ${
                location.pathname === link.path ? 'text-amber-500' : 'text-white'
              } ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} transition-all duration-500`}
            >
              {link.name}
            </Link>
          ))}
          <div className={`pt-10 ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} transition-all duration-700 delay-300`}>
            <Link
              to="/book"
              className="block w-full text-center bg-amber-500 text-white px-10 py-6 rounded-3xl font-bold shadow-2xl text-xl"
            >
              BOOK NOW
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};
