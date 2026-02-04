import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import GetInTouchSection from '@/components/GetInTouchSection';

const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>About Us - Glamour Touch Salon & Academy</title>
        <meta name="description" content="Glamour Touch Salon & Academy: 10+ years of excellence in luxury salon services and professional beauty education, led by Krish and Tina Chauhan." />
      </Helmet>
      <div className="min-h-screen pt-20 bg-offwhite">
        {/* Hero */}
        <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center scale-105"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=2000)',
            }}
          >
            <div className="absolute inset-0 bg-offwhite/20 backdrop-blur-[1px]"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-offwhite/80 via-transparent to-offwhite"></div>
            <div className="absolute inset-0 bg-gold/5"></div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 text-center px-4"
          >
            <span className="text-gold-dark font-poppins font-bold text-xs mb-4 uppercase tracking-[0.4em] block">Our Legacy</span>
            <h1 className="text-5xl md:text-8xl font-playfair font-bold text-luxuryText mb-6 tracking-tight">Our <span className="text-gold-gradient italic">Story</span></h1>
            <div className="w-24 h-1 bg-gold-gradient mx-auto rounded-full"></div>
          </motion.div>
        </section>

        {/* Legacy Section */}
        <section className="py-24 px-4 bg-offwhite overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="space-y-10"
              >
                <h2 className="text-4xl md:text-6xl font-playfair font-bold text-luxuryText leading-[1.1]">Elite Artistry <br /><span className="text-gold-gradient italic">Professional Education</span></h2>
                <div className="space-y-8 text-luxuryTextSecondary text-lg leading-relaxed font-poppins font-light">
                  <p>
                    Glamour Touch Salon & Academy has been proudly serving the beauty industry for over <span className="text-gold-dark font-bold">10 years</span>, delivering exceptional salon services while shaping the next generation of beauty professionals.
                  </p>
                  <p>
                    We are dedicated not only to impressing our clients but also to educating, inspiring, and empowering students who aspire to build successful careers in the salon industry. Our academy provides advanced, industry-relevant training, giving students deep technical knowledge and real-world confidence to perform at a professional level.
                  </p>
                  <p>
                    From basic hair fundamentals to the science behind modern salon techniques, we ensure our students understand how and why things work—so they can consistently deliver a <span className="text-gold-dark font-bold">10/10 client satisfaction</span> experience.
                  </p>
                  <p>
                    Glamour Touch Salon & Academy is a women-owned establishment, led by <span className="text-gold-dark font-bold">Teena Chauhan</span> and <span className="text-gold-dark font-bold">Krish Chauhan</span>, who are highly experienced and passionate about quality education, professionalism, and excellence in the beauty industry.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="relative group"
              >
                <div className="absolute inset-0 border-2 border-gold/10 rounded-premium transform translate-x-6 translate-y-6 group-hover:translate-x-8 group-hover:translate-y-8 transition-all duration-700"></div>
                <div className="luxury-card p-2 relative z-10 overflow-hidden transform group-hover:scale-[1.02] transition-transform duration-700">
                  <img
                    src="https://images.unsplash.com/photo-1595944025373-64a5ecfbf484?q=80&w=800"
                    alt="Parekhs Salon Interior"
                    className="rounded-premium shadow-2xl w-full"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-32 bg-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gold/[0.02]"></div>
          <div className="max-w-7xl mx-auto px-4 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
              {[
                { val: '10+', label: 'Years of Experience' },
                { val: '10/10', label: 'Client Satisfaction' },
                { val: '100%', label: 'Hands-on Training' }
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="space-y-4"
                >
                  <h3 className="text-7xl md:text-8xl font-playfair font-bold tracking-tighter text-gold-gradient">{stat.val}</h3>
                  <div className="w-12 h-0.5 bg-gold-dark/20 mx-auto"></div>
                  <p className="uppercase tracking-[0.4em] text-xs font-poppins font-bold text-luxuryTextSecondary/60">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <GetInTouchSection />
      </div>
    </>
  );
};

export default AboutPage;