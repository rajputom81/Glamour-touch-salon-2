import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Scissors, Sparkles, Heart, Award, Sun, User, ArrowRight } from 'lucide-react';
import GetInTouchSection from '@/components/GetInTouchSection';
import image1 from '@/image/1.avif';
import image2 from '@/image/2.avif';
import image3 from '@/image/3.avif';
import image4 from '@/image/4.avif';
import image5 from '@/image/5.avif';
import image6 from '@/image/6.avif';

const ServicesPage = () => {
  const services = [
    {
      name: 'HAIR CUT',
      icon: Scissors,
      // image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=800',
      image: image1,
      items: [
        { label: 'Basic hair cut / trim', price: '₹300' },
        { label: 'Advance haircut', price: '₹600' },
        { label: 'Artistic haircut', price: '₹800' },
        { label: 'Face framing / bangs', price: '₹200' }
      ]
    },
    {
      name: 'HAIR CARE',
      icon: Heart,
      // image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=800',
      image: image2,
      items: [
        { label: 'Hair wash', price: '₹500*' },
        { label: 'Hair spa', price: '₹1100*' },
        { label: 'Head oil massage', price: '₹300*' },
        { label: 'Hair revival treatment', price: '₹1500*' },
        { label: 'Dandruff treatment', price: '₹1300' }
      ]
    },
    {
      name: 'BLOWOUT / STYLING',
      icon: Sparkles,
      // image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=800',
      image: image3,
      items: [
        { label: 'Simple blow dry', price: '₹300*' },
        { label: 'Styled blow out', price: '₹500*' },
        { label: 'Ironing / curls', price: '₹1200*' },
        { label: 'Rollers volume blowout', price: '₹1500*' }
      ]
    },
    {
      name: 'HAIR COLOR',
      icon: Sun,
      image: image4,
      items: [
        { label: 'Touch up', price: '₹1700' },
        { label: 'Global hair color', price: '₹3500' },
        { label: 'Global color correction', price: '₹3999*' },
        { label: 'Global hair color removal', price: '₹1500' },
        { label: '3D global hair color', price: '₹4499*' }
      ]
    },
    {
      name: 'HIGHLIGHTS / BALAYAGE',
      icon: Award,
      // image: 'https://images.unsplash.com/photo-1620331311520-246422fd82f9?q=80&w=800',
      image: image5,
      items: [
        { label: 'Per foil', price: '₹300' },
        { label: 'Highlights', price: '₹5999*' },
        { label: 'Highlights with global color', price: '₹7999*' },
        { label: 'Balayage', price: '₹7999*' },
        { label: '3D highlights', price: '₹7999*' },
        { label: 'Ash highlights / balayage', price: '₹8999*' }
      ]
    },
    {
      name: 'TEXTURE / PROTEIN TREATMENT',
      icon: User,
      image: image6,
      items: [
        { label: 'Brazilian Botox', price: '₹7999' },
        { label: 'Nanoplastia', price: '₹6999' },
        { label: 'Smoothening / straightening', price: '₹4999*' },
        { label: 'Fusion / keratin', price: '₹3999*' }
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Our Services - Glamour Touch Salon & Academy</title>
        <meta name="description" content="Explore our premium salon services and academy courses. From expert haircuts to advanced protein treatments and professional beauty training." />
      </Helmet>
      <div className="min-h-screen pt-20 bg-offwhite">
        {/* Header */}
        <section className="py-24 text-center px-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-gold/[0.02]"></div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl mx-auto relative z-10"
          >
            <span className="text-gold-dark font-poppins font-bold uppercase tracking-[0.5em] text-[10px] mb-4 block">Premium Catalog</span>
            <h1 className="text-5xl md:text-8xl font-playfair font-bold text-luxuryText mb-6 tracking-tight">Our <span className="text-gold-gradient italic">Services</span></h1>
            <div className="w-24 h-1 bg-gold-gradient mx-auto rounded-full mb-8"></div>
            <p className="text-luxuryTextSecondary text-xl font-poppins font-light italic">Where master artistry meets professional excellence.</p>
          </motion.div>
        </section>

        {/* Services List */}
        <section className="pb-24 px-4">
          <div className="max-w-7xl mx-auto space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="luxury-card overflow-hidden group shadow-luxury"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="h-80 lg:h-auto relative overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                    />
                    <div className="absolute inset-0 bg-gold/10 mix-blend-overlay"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
                  </div>
                  <div className="p-10 lg:p-20 flex flex-col justify-center bg-white/40 backdrop-blur-sm">
                    <div className="flex items-center gap-6 mb-10">
                      <div className="w-16 h-16 shrink-0 aspect-square bg-gold-gradient text-black rounded-premium flex items-center justify-center shadow-luxury transform group-hover:rotate-6 transition-transform duration-500">
                        <service.icon size={28} className="shrink-0" />
                      </div>
                      <h2 className="text-3xl md:text-4xl font-playfair font-bold text-luxuryText tracking-tight">{service.name}</h2>
                    </div>

                    <ul className="space-y-6 mb-12">
                      {service.items.map((item, i) => (
                        <li key={i} className="flex items-center justify-between border-b border-gold/5 pb-4 text-luxuryTextSecondary group/item hover:text-gold-dark transition-colors duration-300">
                          <div className="flex items-center">
                            <span className="w-1.5 h-1.5 bg-gold-dark rounded-full mr-4 scale-0 group-item-hover:scale-100 transition-transform duration-300"></span>
                            <span className="font-poppins font-medium">{item.label}</span>
                          </div>
                          <span className="font-playfair font-bold text-luxuryText text-lg">{item.price}</span>
                        </li>
                      ))}
                    </ul>

                    <div>
                      <Link
                        to="/book-now"
                        className="luxury-button group !inline-flex !flex-row items-center justify-center gap-3 px-10 py-5 text-sm text-black whitespace-nowrap"
                      >
                        <span className="leading-none">Reserve Category</span>

                        <ArrowRight
                          size={18}
                          className="shrink-0 transition-transform duration-300 group-hover:translate-x-1.5"
                        />
                      </Link>


                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-4 bg-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gold/[0.03]"></div>
          <div className="max-w-5xl mx-auto text-center luxury-card p-16 md:p-24 relative z-10 overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full -mr-48 -mt-48 blur-3xl"></div>
            <div className="relative z-10 flex flex-col items-center">
              <span className="text-gold-dark font-poppins font-bold uppercase tracking-[0.4em] text-[10px] mb-6 block">The Transformation Awaits</span>
              <h2 className="text-4xl md:text-6xl font-playfair font-bold mb-8 tracking-tight text-luxuryText">Ready for Absolute <span className="text-gold-gradient italic">Excellence?</span></h2>
              <p className="text-xl text-luxuryTextSecondary mb-12 font-poppins font-light italic max-w-2xl mx-auto leading-relaxed">Join Glamour Touch Salon & Academy today and experience beauty redefined through master artistry.</p>
              <Link
                to="/book-now"
                className="luxury-button inline-flex items-center justify-center px-16 py-6 text-lg text-black"
              >
                Reserve Your Appointment
              </Link>
            </div>
          </div>
        </section>

        <GetInTouchSection />
      </div>
    </>
  );
};

export default ServicesPage;