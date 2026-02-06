import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Send } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { toast } from 'react-hot-toast';

const ReviewForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        gender: 'female',
        service: 'Haircut',
        stars: 5,
        comment: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const services = ['Hair Cut', 'Hair Care', 'Blowout / Styling', 'Hair Color', 'Highlights / Balayage', 'Texture / Protein Treatment'];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const { error } = await supabase
                .from('reviews')
                .insert([formData]);

            if (error) throw error;

            toast.success('Thank you for your review!');
            setFormData({
                name: '',
                gender: 'female',
                service: 'Haircut',
                stars: 5,
                comment: ''
            });
        } catch (error) {
            console.error('Error submitting review:', error);
            toast.error('Failed to submit review. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto mt-20 p-10 md:p-14 luxury-card relative overflow-hidden">
            <div className="text-center mb-12">
                <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-gold-dark font-poppins font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block"
                >
                    Voice of Luxury
                </motion.span>
                <h3 className="text-4xl font-playfair font-bold text-luxuryText mb-3 tracking-tight">Share Your <span className="text-gold-gradient italic">Story</span></h3>
                <p className="text-luxuryTextSecondary font-poppins font-light italic">Your journey of transformation inspires our pursuit of perfection.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Name */}
                    <div className="space-y-3">
                        <label className="text-[10px] uppercase tracking-[0.3em] text-gold-dark font-bold ml-1">Full Name</label>
                        <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full bg-white/50 border border-gold/10 rounded-premium px-6 py-5 text-luxuryText placeholder-luxuryTextSecondary/30 focus:bg-white focus:border-gold/30 focus:shadow-luxury outline-none transition-all duration-300"
                            placeholder="Your Name"
                        />
                    </div>

                    {/* Gender */}
                    <div className="space-y-3">
                        <label className="text-[10px] uppercase tracking-[0.3em] text-gold-dark font-bold ml-1">Gender</label>
                        <div className="flex gap-4">
                            {['male', 'female'].map((g) => (
                                <button
                                    key={g}
                                    type="button"
                                    onClick={() => setFormData({ ...formData, gender: g })}
                                    className={`flex-1 py-5 rounded-premium border transition-all capitalize font-poppins font-bold tracking-[0.2em] text-[10px] ${formData.gender === g
                                        ? 'bg-gold-gradient text-black border-transparent shadow-luxury'
                                        : 'bg-white/50 text-luxuryTextSecondary border-gold/10 hover:border-gold/30'
                                        }`}
                                >
                                    {g}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Service */}
                    <div className="space-y-3">
                        <label className="text-[10px] uppercase tracking-[0.3em] text-gold-dark font-bold ml-1">Service Experience</label>
                        <div className="relative">
                            <select
                                value={formData.service}
                                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                className="w-full bg-white/50 border border-gold/10 rounded-premium px-6 py-5 text-luxuryText focus:bg-white focus:border-gold/30 focus:shadow-luxury outline-none transition-all duration-300 appearance-none cursor-pointer"
                            >
                                {services.map((s) => (
                                    <option key={s} value={s} className="bg-white text-luxuryText">
                                        {s}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Stars */}
                    <div className="space-y-3">
                        <label className="text-[10px] uppercase tracking-[0.3em] text-gold-dark font-bold ml-1">Overall Rating</label>
                        <div className="flex items-center h-[66px] px-8 bg-white/50 border border-gold/10 rounded-premium gap-3 shadow-sm">
                            {[1, 2, 3, 4, 5].map((s) => (
                                <button
                                    key={s}
                                    type="button"
                                    onClick={() => setFormData({ ...formData, stars: s })}
                                    className="hover:scale-125 transition-transform duration-300"
                                >
                                    <Star
                                        size={22}
                                        className={s <= formData.stars ? 'fill-gold-dark text-gold-dark' : 'text-gold-soft'}
                                    />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Comment */}
                <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.3em] text-gold-dark font-bold ml-1">Your Gratification</label>
                    <textarea
                        required
                        rows={5}
                        value={formData.comment}
                        onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                        className="w-full bg-white/50 border border-gold/10 rounded-premium px-6 py-5 text-luxuryText placeholder-luxuryTextSecondary/30 focus:bg-white focus:border-gold/30 focus:shadow-luxury outline-none transition-all duration-300 resize-none min-h-[160px]"
                        placeholder="Describe your transformation experience..."
                    />
                </div>

                {/* Submit */}
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={isSubmitting}
                    type="submit"
                    className="luxury-button group w-full !inline-flex !flex-row items-center justify-center gap-3 py-6 text-lg text-black whitespace-nowrap"
                >
                    {isSubmitting ? (
                        <>
                            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin shrink-0" />
                            <span className="leading-none">Submitting...</span>
                        </>
                    ) : (
                        <>
                            <span className="leading-none">Share Your Story</span>

                            <Send
                                size={20}
                                className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                            />
                        </>
                    )}
                </motion.button>

            </form>
        </div>
    );
};

export default ReviewForm;
