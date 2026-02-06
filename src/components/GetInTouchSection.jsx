import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { supabase } from '@/lib/customSupabaseClient';
import { useToast } from '@/components/ui/use-toast';

const GetInTouchSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: ''
  });

  const services = ['Hair Salon Services', 'Beauty Academy Enquiry', 'Hair Color', 'Skin Treatment', 'Bridal & Styling'];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) {
      toast({
        title: 'Error',
        description: 'Please fill in all required fields',
        variant: 'destructive'
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await supabase
        .from('contact_queries')
        .insert([{
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          service: formData.service || 'General',
          message: formData.message,
          status: 'new'
        }]);

      if (error) throw error;

      toast({
        title: 'Success!',
        description: 'Your enquiry has been sent successfully.'
      });
      setFormData({ name: '', phone: '', email: '', service: '', message: '' });
    } catch (error) {
      console.error('Error:', error);
      toast({
        title: 'Error',
        description: 'Failed to send enquiry. Please try again.',
        variant: 'destructive'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-24 px-4 bg-offwhite overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold-dark font-poppins font-bold uppercase tracking-[0.4em] text-xs mb-4 block"
          >
            Connect With Us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-playfair font-bold text-luxuryText tracking-tight"
          >
            Get In <span className="text-gold-gradient italic">Touch</span>
          </motion.h2>
          <div className="w-20 h-1 bg-gold-gradient mx-auto mt-8 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:items-stretch">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="luxury-card p-10 md:p-12 lg:h-[750px] flex flex-col"
          >
            <h4 className="text-3xl font-playfair font-bold text-luxuryText mb-10 tracking-tight">Send an Enquiry</h4>
            <form onSubmit={handleSubmit} className="space-y-8 flex-grow flex flex-col">
              <div className="space-y-6">
                <div className="relative group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name *"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-6 py-5 bg-white/50 border border-gold/10 rounded-premium text-luxuryText placeholder-luxuryTextSecondary/50 focus:bg-white focus:border-gold/30 focus:shadow-luxury outline-none transition-all duration-300"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number *"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-6 py-5 bg-white/50 border border-gold/10 rounded-premium text-luxuryText placeholder-luxuryTextSecondary/50 focus:bg-white focus:border-gold/30 focus:shadow-luxury outline-none transition-all duration-300"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-6 py-5 bg-white/50 border border-gold/10 rounded-premium text-luxuryText placeholder-luxuryTextSecondary/50 focus:bg-white focus:border-gold/30 focus:shadow-luxury outline-none transition-all duration-300"
                  />
                </div>

                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-6 py-5 bg-white/50 border border-gold/10 rounded-premium text-luxuryText focus:bg-white focus:border-gold/30 focus:shadow-luxury outline-none transition-all duration-300 appearance-none cursor-pointer"
                >
                  <option value="" className="bg-offwhite text-luxuryText">Select Service (Optional)</option>
                  {services.map(s => (
                    <option key={s} value={s} className="bg-white text-luxuryText">{s}</option>
                  ))}
                </select>

                <textarea
                  name="message"
                  placeholder="Your Message *"
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-6 py-5 bg-white/50 border border-gold/10 rounded-premium text-luxuryText placeholder-luxuryTextSecondary/50 focus:bg-white focus:border-gold/30 focus:shadow-luxury outline-none transition-all duration-300 resize-none min-h-[180px]"
                ></textarea>
              </div>

              <div className="mt-auto pt-10">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="luxury-button w-full py-5 text-lg text-black"
                >
                  {isSubmitting ? 'SENDING...' : 'SEND ENQUIRY'}
                </button>
              </div>
            </form>
          </motion.div>

          {/* Info Boxes */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <a href="https://wa.me/917359995535" target="_blank" rel="noopener noreferrer" className="group h-full">
                <div className="luxury-card p-8 h-full flex flex-col items-center text-center gap-6 group-hover:border-gold/40">
                  <div className="w-16 h-16 bg-gold-soft rounded-2xl flex items-center justify-center text-gold-dark group-hover:bg-gold-gradient group-hover:text-black transition-all duration-500 shadow-luxury">
                    <MessageCircle size={28} />
                  </div>
                  <div>
                    <h5 className="text-luxuryText font-playfair font-bold text-xl mb-2">WhatsApp</h5>
                    <p className="text-southeast-red font-poppins font-bold tracking-[0.1em] text-lg">+91 73599 95535</p>
                  </div>
                </div>
              </a>

              <a href="tel:+917359995535" className="group h-full">
                <div className="luxury-card p-8 h-full flex flex-col items-center text-center gap-6 group-hover:border-gold/40">
                  <div className="w-16 h-16 bg-gold-soft rounded-2xl flex items-center justify-center text-gold-dark group-hover:bg-gold-gradient group-hover:text-black transition-all duration-500 shadow-luxury">
                    <Phone size={28} />
                  </div>
                  <div>
                    <h5 className="text-luxuryText font-playfair font-bold text-xl mb-2">Phone</h5>
                    <p className="text-southeast-red font-poppins font-bold tracking-[0.1em] text-lg">+91 73599 95535</p>
                  </div>
                </div>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="luxury-card p-8 flex flex-col items-center text-center gap-6">
                <div className="w-16 h-16 bg-gold-soft rounded-2xl flex items-center justify-center text-gold-dark shadow-luxury">
                  <MapPin size={28} />
                </div>
                <div>
                  <h5 className="text-luxuryText font-playfair font-bold text-xl mb-2">Visit Us</h5>
                  <p className="text-luxury-orange font-poppins font-semibold leading-relaxed">
                    Glamour Touch Salon,<br /> Shop no-17, opp. pushpa mahadev, ,<br />
                    New Maninagar
                  </p>
                </div>
              </div>

              <div className="luxury-card p-8 flex flex-col items-center text-center gap-6">
                <div className="w-16 h-16 bg-gold-soft rounded-2xl flex items-center justify-center text-gold-dark shadow-luxury">
                  <Clock size={28} />
                </div>
                <div>
                  <h5 className="text-luxuryText font-playfair font-bold text-xl mb-2">Business Hours</h5>
                  <p className="text-luxuryTextSecondary font-poppins font-bold tracking-tight mb-1">10:30 AM - 08:00 PM</p>
                  <p className="text-gold-dark font-bold text-xs uppercase tracking-[0.2em]">Monday - Sunday</p>
                </div>
              </div>
            </div>

            {/* Refined Google Map Section */}
            <div className="flex flex-col flex-grow">
              <div className="luxury-card p-2 flex-grow min-h-[250px] relative group overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d229.56859958546715!2d72.6438338940173!3d22.983438466419425!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e86215b91407f%3A0x7888f221c45a2de5!2sGlamour%20Touch%20salon%20and%20Academy!5e0!3m2!1sen!2sin!4v1770218024242!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Salon Location"
                  className="pointer-events-none group-hover:pointer-events-auto transition-all duration-700"
                ></iframe>
                <div className="absolute inset-0 pointer-events-none border border-gold/10 rounded-[20px]"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default GetInTouchSection;