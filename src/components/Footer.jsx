import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0A0A0A] border-t border-gold/10 pt-24 pb-12 text-[#999999]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-16">
          {/* Brand */}
          <div className="space-y-8">
            <Link to="/" className="inline-block group">
              <span className="text-2xl font-playfair font-bold text-white uppercase tracking-[0.2em] group-hover:text-gold transition-colors">Glamour Touch<span className="text-gold-gradient italic">.</span></span>
            </Link>
            <p className="text-sm leading-relaxed font-poppins font-light text-[#777777]">Redefining beauty standards through master artistry and premium luxury experiences. Join us on a journey of elegance.</p>
            <div className="flex gap-5">
              {[Instagram].map((Icon, i) => (
                <a key={i} href="https://www.instagram.com/hairxchris25?igsh=NXVkeXRvb2Jjb2hj" className="w-11 h-11 rounded-premium bg-gold/5 flex items-center justify-center text-gold-dark hover:bg-gold-gradient hover:text-black transition-all duration-300 shadow-luxury border border-gold/10">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-playfair font-bold mb-8 uppercase tracking-[0.3em] text-[10px]">Curation</h4>
            <ul className="space-y-4 text-xs font-poppins font-medium uppercase tracking-widest">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Services', path: '/services' },
                { name: 'Gallery', path: '/gallery' },
                { name: 'Book Now', path: '/book-now' }
              ].map((link, i) => (
                <li key={i}>
                  <Link to={link.path} className="hover:text-gold transition-all duration-300 flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-3 h-px bg-gold transition-all duration-300"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-playfair font-bold mb-8 uppercase tracking-[0.3em] text-[10px]">Connection</h4>
            <ul className="space-y-6 text-sm font-poppins font-light">
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-gold/5 flex items-center justify-center text-gold-dark shrink-0">
                  <Phone size={18} />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase tracking-widest text-[#555555]">Call Us</span>
                  <a href="tel:+917359995535" className="text-southeast-red hover:text-gold transition-colors font-bold text-lg tracking-[0.1em]">+91 73599 95535</a>
                </div>
              </li>
              <li className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-gold/5 flex items-center justify-center text-gold-dark shrink-0">
                  <Mail size={18} />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase tracking-widest text-[#555555]">Email</span>
                  <a href="mailto:info@glamourtouch.com" className="text-white hover:text-gold transition-colors font-medium">info@glamourtouch.com</a>
                </div>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-white font-playfair font-bold mb-8 uppercase tracking-[0.3em] text-[10px]">Experience</h4>
            <div className="p-6 rounded-premium border border-gold/10 bg-white/5 backdrop-blur-sm">
              <span className="text-gold-dark font-bold text-[10px] uppercase tracking-widest mb-2 block">Monday – Sunday</span>
              <span className="text-white font-bold text-lg tracking-tight block">10:30 AM – 8:00 PM</span>
            </div>
          </div>
        </div>

        <div className="border-t border-gold/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-[#555555] font-poppins uppercase tracking-[0.2em]">
          <p>&copy; {new Date().getFullYear()} Glamour Touch Salon & Academy. <span className="text-white/20">Handcrafted Excellence.</span></p>
          <div className="flex gap-8 font-bold">
            {/* <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a> */}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;