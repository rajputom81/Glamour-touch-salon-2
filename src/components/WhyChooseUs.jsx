import React from 'react';
import { motion } from 'framer-motion';
import { Users, Sparkles, Heart, Award, Star, Crown } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: Users,
      title: 'Expert Professionals',
      description: 'Our certified stylists bring years of experience and passion to every service.'
    },
    {
      icon: Sparkles,
      title: 'Premium Products',
      description: 'We use only top-tier international brands like L’Oreal, Lotus, and Kenpeki.'
    },
    {
      icon: Heart,
      title: 'Luxury Experience',
      description: 'Relax in our modern, comfortable salon with a warm, welcoming atmosphere.'
    },
    {
      icon: Award,
      title: 'Personalized Service',
      description: 'Every treatment is customized to suit your unique needs and preferences.'
    },
    {
      icon: Star,
      title: 'Academy Excellence',
      description: 'Professional guidance and 100% hands-on training for aspiring beauty experts.'
    },
    {
      icon: Crown,
      title: 'Master Artistry',
      description: 'Driven by creativity and precision, we define beauty through innovative techniques.'
    }
  ];

  return (
    <section className="py-24 px-4 bg-offwhite overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-gold-dark font-poppins font-bold uppercase tracking-[0.4em] text-xs mb-4 block">Our Commitment</span>
          <h2 className="text-4xl md:text-6xl font-playfair font-bold text-luxuryText mb-6 tracking-tight">The Definition of <span className="text-gold-gradient italic">Luxury</span></h2>
          <div className="w-24 h-1 bg-gold-gradient mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="luxury-card p-10 group"
            >
              <div className="w-16 h-16 bg-gold-soft rounded-2xl flex items-center justify-center mb-8 border border-gold/10 group-hover:bg-gold-gradient transition-all duration-500 transform group-hover:rotate-6 shadow-luxury">
                <feature.icon className="text-gold-dark group-hover:text-white transition-colors" size={30} />
              </div>
              <h3 className="text-2xl font-playfair font-bold text-luxuryText mb-4 tracking-tight group-hover:text-gold transition-colors">{feature.title}</h3>
              <p className="text-luxuryTextSecondary leading-relaxed font-poppins font-light">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;