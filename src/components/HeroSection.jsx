import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{
          backgroundImage: 'url(https://media.istockphoto.com/id/1856117770/photo/modern-beauty-salon.jpg?s=612x612&w=0&k=20&c=dVZtsePk2pgbqDXwVkMm-yIw5imnZ2rnkAruR7zf8EA=)',
        }}
      >
        <div className="absolute inset-0 bg-offwhite/40 backdrop-blur-[1px]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-offwhite/60 via-transparent to-offwhite"></div>
        <div className="absolute inset-0 bg-gold/5 pointer-events-none"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8 md:mb-10"
        >
          <span className="text-gold-dark font-poppins font-bold uppercase tracking-[0.5em] text-[10px] md:text-xs">
            Experience the Art of Perfection
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-5xl md:text-8xl lg:text-9xl font-playfair font-bold text-luxuryText mb-10 tracking-tighter leading-[1.1] md:leading-[1]"
        >
          Glamour Touch <br />
          <span className="text-gold-gradient italic block mt-4">Salon & Academy</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-2xl text-luxuryTextSecondary mb-14 md:mb-16 font-poppins font-light max-w-2xl mx-auto leading-relaxed"
        >
          A Decade of Master Artistry and Professional Excellence in Luxury Hair and Beauty.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Link
            to="/book-now"
            className="luxury-button px-14 py-6 text-lg"
          >
            Explore Masterpieces
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block"
      >
        <div className="w-px h-20 bg-gradient-to-b from-gold/0 via-gold/50 to-gold/0 relative">
          <motion.div
            animate={{ y: [0, 80, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-gold rounded-full shadow-goldGlow"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;