import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Star, Award, Users, Smile, ArrowRight } from 'lucide-react';
import GetInTouchSection from '@/components/GetInTouchSection';
import ReviewSlider from '@/components/ReviewSlider';
import ReviewForm from '@/components/ReviewForm';
import ProductsSection from '@/components/ProductsSection';
import WhyChooseUs from '@/components/WhyChooseUs';
import Statistics from '@/components/Statistics';

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>Glamour Touch Salon & Academy - Where Beauty Meets Excellence</title>
        <meta name="description" content="Experience premium luxury beauty services and professional education at Glamour Touch Salon & Academy. Expert stylists, 10+ years experience, and personalized care." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2000)' }}
        >
          <div className="absolute inset-0 bg-offwhite/40 backdrop-blur-[1px]"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-offwhite via-transparent to-offwhite/60"></div>
          <div className="absolute inset-0 bg-gold/5"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-8 py-3 bg-white/20 backdrop-blur-md rounded-full border border-white/30 mb-8 md:mb-12 shadow-luxury"
          >
            <span className="text-luxuryText font-poppins font-bold uppercase tracking-[0.5em] text-[10px]">
              The Gold Standard of Beauty
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-8xl lg:text-[9rem] font-playfair font-bold text-luxuryText mb-10 leading-[1.1] md:leading-[1] tracking-tighter"
          >
            Glamour <br />
            <span className="text-gold-gradient italic">Touch</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-lg md:text-2xl text-luxuryTextSecondary mb-14 md:mb-20 max-w-3xl mx-auto font-poppins font-light leading-relaxed tracking-wide"
          >
            A sanctuary of master artistry and premium education. <br className="hidden md:block" />
            Crafting elegance for over a decade.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="flex flex-col sm:flex-row gap-6 md:gap-10 justify-center"
          >
            <Link
              to="/book-now"
              className="luxury-button px-14 py-6 text-lg"
            >
              Reserve Experience
            </Link>
            <Link
              to="/services"
              className="px-14 py-6 bg-white/30 backdrop-blur-md border border-gold/30 text-gold-dark text-lg font-poppins font-bold uppercase tracking-widest rounded-premium hover:bg-gold-gradient hover:text-white hover:border-transparent transition-all duration-500 shadow-luxury"
            >
              Explore Curation
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block"
        >
          <div className="w-px h-20 bg-gradient-to-b from-gold to-transparent"></div>
        </motion.div>
      </section>

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Products Section Integration */}
      <ProductsSection />

      {/* Statistics */}
      <Statistics />

      {/* Customer Reviews */}
      <section className="py-24 px-4 bg-offwhite overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-gold text-sm font-bold uppercase tracking-[0.4em] mb-4">Customer Experience</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-black mb-6">What Our Clients Say</h3>
            <div className="w-24 h-1 bg-gold/30 mx-auto"></div>
          </div>

          <ReviewSlider />

          <ReviewForm />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-4 bg-offwhite overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-gold-dark font-poppins font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block"
            >
              Curiosity & Clarity
            </motion.span>
            <h2 className="text-4xl md:text-6xl font-playfair font-bold text-luxuryText mb-6 tracking-tight">Frequently Asked <span className="text-gold-gradient italic">Questions</span></h2>
            <div className="w-20 h-1 bg-gold-gradient mx-auto rounded-full"></div>
          </div>

          <div className="space-y-6">
            {[
              { q: "Do I need to book an appointment in advance?", a: "To ensure your preferred master stylist and time slot, we highly recommend booking in advance. However, we do accommodate walk-ins based on availability for a spontaneous luxury experience." },
              { q: "What premium brands do you use?", a: "We partner exclusively with world-renowned professional brands including L'Oreal Professionnel, Lotus Herbals, and Kenpeki to deliver exceptional results with the finest ingredients." },
              { q: "Do you offer academy courses for aspiring artists?", a: "Absolutely. Our professional beauty academy provides intensive, hands-on training with master educators, focusing on advanced techniques and industry-transcending skills." },
              { q: "What are your hours of indulgence?", a: "We are delighted to serve you Monday through Sunday, from 10:30 AM to 8:00 PM." }
            ].map((item, i) => (
              <FAQItem key={i} index={i} question={item.q} answer={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Get In Touch */}
      <GetInTouchSection />
    </>
  );
};

const FAQItem = ({ question, answer, index }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`luxury-card overflow-hidden group transition-all duration-500 ${isOpen ? 'ring-1 ring-gold/20' : ''}`}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-8 text-left group-hover:bg-gold-soft transition-colors duration-500"
      >
        <span className="text-lg md:text-xl font-playfair font-bold text-luxuryText tracking-tight group-hover:text-gold-dark transition-colors">{question}</span>
        <div className={`w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center transition-all duration-500 ${isOpen ? 'bg-gold-gradient text-white rotate-180 border-transparent shadow-luxury' : 'text-gold-dark bg-white'}`}>
          <ChevronDown size={20} />
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="p-8 pt-0 text-luxuryTextSecondary leading-relaxed font-poppins font-light border-t border-gold/5 bg-white/30">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default HomePage;