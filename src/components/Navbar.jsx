import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'glassmorphism py-3 shadow-luxury' : 'bg-transparent py-6'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-4 group">
            <div className="w-12 h-12 bg-gold-gradient text-black flex items-center justify-center font-playfair font-bold text-2xl rounded-premium group-hover:scale-105 transition-all shadow-luxury">
              G
            </div>
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-playfair font-bold text-black tracking-tight leading-none group-hover:text-gold transition-colors">
                Glamour Touch
              </span>
              <span className="text-[10px] md:text-xs font-poppins font-medium text-gold-dark uppercase tracking-[0.3em] leading-tight">
                Salon & Academy
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-xs font-bold uppercase tracking-[0.2em] transition-all relative py-2 ${isActive(link.path) ? 'text-gold-dark nav-link-active' : 'text-luxuryTextSecondary nav-link hover:text-gold'
                  }`}
              >
                {link.name}
              </Link>
            ))}

            <Link
              to="/book-now"
              className="luxury-button px-8 py-3.5 text-black"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-luxuryText p-2 hover:bg-gold/10 rounded-premium transition-colors"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="md:hidden absolute top-full left-0 right-0 glassmorphism mt-2 mx-4 rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="px-6 py-8 space-y-6 flex flex-col items-center">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-lg font-playfair font-bold uppercase tracking-widest ${isActive(link.path) ? 'text-gold-dark' : 'text-luxuryTextSecondary hover:text-gold'
                    }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/book-now"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full luxury-button py-4 text-center text-black"
                style={{
                  color: "#0A0A09"
                }}
              >
                Book Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;