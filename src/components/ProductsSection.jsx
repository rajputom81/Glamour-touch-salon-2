import React from 'react';
import { motion } from 'framer-motion';

const ProductsSection = () => {
    const products = [
        { name: 'L’Oreal', description: 'Professional Hair Care & Color' },
        { name: 'Lotus', description: 'Premium Skin Care Solutions' },
        { name: 'Kenpeki', description: 'Advanced Beauty Excellence' }
    ];

    return (
        <section className="py-24 bg-offwhite overflow-hidden">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-gold-dark font-poppins font-bold uppercase tracking-[0.4em] text-xs mb-4"
                    >
                        Excellence in every detail
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-playfair font-bold text-luxuryText tracking-tight"
                    >
                        Our Professional <span className="text-gold-gradient italic">Partners</span>
                    </motion.h2>
                    <div className="w-20 h-1 bg-gold-gradient mx-auto mt-6 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.name}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="luxury-card p-12 text-center group"
                        >
                            <div className="mb-8 inline-block px-8 py-5 bg-white rounded-premium shadow-luxury border border-gold/5 group-hover:scale-110 transition-transform duration-500">
                                <span className="text-3xl font-playfair font-bold text-luxuryText group-hover:text-gold-dark transition-colors">{product.name}</span>
                            </div>
                            <p className="text-luxuryTextSecondary font-poppins font-light leading-relaxed">{product.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductsSection;
