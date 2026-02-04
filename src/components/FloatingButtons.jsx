import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

const FloatingButtons = () => {
  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
      {/* WhatsApp */}
      <motion.a
        href="https://wa.me/917359995535"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        className="w-14 h-14 bg-gold border border-gold/10 rounded-full flex items-center justify-center text-white shadow-lg shadow-gold/30 hover:shadow-gold/50 transition-all group"
        title="Chat on WhatsApp"
      >
        <MessageCircle size={24} className="group-hover:scale-110 transition-transform" />
      </motion.a>

      {/* Phone */}
      <motion.a
        href="tel:+917359995535"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.1 }}
        whileHover={{ scale: 1.1 }}
        className="w-14 h-14 bg-white text-gold border border-gold/20 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all"
        title="Call Us"
      >
        <Phone size={24} />
      </motion.a>
    </div>
  );
};

export default FloatingButtons;