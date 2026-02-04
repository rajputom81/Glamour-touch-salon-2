import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { supabase } from '../lib/supabase';

const ReviewSlider = () => {
    const [reviews, setReviews] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [loading, setLoading] = useState(true);
    const autoSlideTimer = useRef(null);

    const fetchReviews = async () => {
        try {
            const { data, error } = await supabase
                .from('reviews')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setReviews(data || []);
        } catch (error) {
            console.error('Error fetching reviews:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReviews();

        const subscription = supabase
            .channel('public:reviews')
            .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'reviews' }, (payload) => {
                setReviews((innerReviews) => [payload.new, ...innerReviews]);
            })
            .subscribe();

        return () => {
            supabase.removeChannel(subscription);
        };
    }, []);

    // To move smoothly from LEFT -> RIGHT, we decrement the index
    // so the items' relative offset increases (moving them to the right).
    const rotateRight = useCallback(() => {
        if (reviews.length === 0) return;
        setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
    }, [reviews.length]);

    const rotateLeft = useCallback(() => {
        if (reviews.length === 0) return;
        setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, [reviews.length]);

    const startAutoSlide = useCallback(() => {
        if (autoSlideTimer.current) clearInterval(autoSlideTimer.current);
        autoSlideTimer.current = setInterval(rotateRight, 3000);
    }, [rotateRight]);

    useEffect(() => {
        startAutoSlide();
        return () => clearInterval(autoSlideTimer.current);
    }, [startAutoSlide]);

    const handleManualNav = (dir) => {
        if (dir === 'right') rotateRight();
        else rotateLeft();
        startAutoSlide(); // Ensure auto-slide continues after manual click
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gold"></div>
            </div>
        );
    }

    if (reviews.length === 0) {
        return (
            <div className="text-center text-gray-500 py-12">
                No reviews yet. Be the first to leave one!
            </div>
        );
    }

    const MALE_AVATARS = [
        "https://api.dicebear.com/9.x/adventurer/svg?seed=Brian",
        "https://api.dicebear.com/9.x/adventurer/svg?seed=Jocelyn",
        "https://api.dicebear.com/9.x/micah/svg?seed=Kimberly",
        "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Caleb",
        "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Leah",
        "https://api.dicebear.com/9.x/notionists/svg?seed=Kimberly",
        "https://api.dicebear.com/9.x/toon-head/svg?seed=Jocelyn",
        "https://api.dicebear.com/9.x/toon-head/svg?seed=Maria",
        "https://api.dicebear.com/9.x/toon-head/svg?seed=Brooklynn"
    ];

    const FEMALE_AVATARS = [
        "https://api.dicebear.com/9.x/adventurer/svg?seed=Oliver",
        "https://api.dicebear.com/9.x/adventurer/svg?seed=Maria",
        "https://api.dicebear.com/9.x/adventurer/svg?seed=Brooklynn",
        "https://api.dicebear.com/9.x/adventurer/svg?seed=Jack",
        "https://api.dicebear.com/9.x/adventurer/svg?seed=Kimberly",
        "https://api.dicebear.com/9.x/adventurer/svg?seed=Sarah",
        "https://api.dicebear.com/9.x/adventurer/svg?seed=Avery",
        "https://api.dicebear.com/9.x/notionists/svg?seed=Brian",
        "https://api.dicebear.com/9.x/toon-head/svg?seed=Eliza"
    ];

    const getAvatarUrl = (review, allReviews) => {
        const sameGenderReviews = allReviews
            .filter(r => r.gender === review.gender)
            .sort((a, b) => new Date(a.created_at) - new Date(b.created_at));

        const reviewIndex = sameGenderReviews.findIndex(r => r.id === review.id);
        const avatars = review.gender === 'female' ? FEMALE_AVATARS : MALE_AVATARS;
        return avatars[reviewIndex % avatars.length];
    };

    return (
        <div className="relative max-w-7xl mx-auto px-4 py-20 overflow-visible">
            <div className="flex justify-center items-center min-h-[500px] relative">
                {reviews.map((review, index) => {
                    let offset = index - currentIndex;
                    const len = reviews.length;

                    if (offset > len / 2) offset -= len;
                    if (offset < -len / 2) offset += len;

                    const isVisible = Math.abs(offset) <= 1.5;
                    const isMiddle = Math.abs(offset) < 0.1;

                    return (
                        <motion.div
                            key={review.id}
                            initial={false}
                            animate={{
                                x: offset * (window.innerWidth < 768 ? 320 : 450),
                                scale: isMiddle ? 1 : 0.85,
                                opacity: isVisible ? (1 - Math.abs(offset) * 0.4) : 0,
                                zIndex: isMiddle ? 20 : 10,
                                rotate: offset * 2,
                            }}
                            transition={{
                                duration: 0.8,
                                ease: [0.16, 1, 0.3, 1],
                            }}
                            style={{ position: 'absolute' }}
                            className={`w-[300px] md:w-[420px] luxury-card p-12 text-center group ${isMiddle ? 'border-gold/30 ring-2 ring-gold/5' : ''}`}
                        >
                            <div className="flex flex-col items-center">
                                <div className="w-24 h-24 rounded-full overflow-hidden mb-8 border-4 border-white shadow-luxury relative p-1 bg-gold-gradient">
                                    <div className="w-full h-full rounded-full overflow-hidden border-2 border-white bg-offwhite">
                                        <img
                                            src={getAvatarUrl(review, reviews)}
                                            alt={review.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                </div>

                                <span className="text-gold-dark font-poppins font-bold uppercase tracking-[0.3em] text-[10px] mb-3 block">
                                    {review.service}
                                </span>

                                <h4 className="text-2xl font-playfair font-bold text-luxuryText mb-1 tracking-tight">{review.name}</h4>
                                <p className="text-luxuryTextSecondary/50 text-[10px] mb-6 font-poppins uppercase tracking-widest leading-none">
                                    {new Date(review.created_at).toLocaleDateString(undefined, {
                                        month: 'short',
                                        day: 'numeric',
                                        year: 'numeric'
                                    })}
                                </p>

                                <div className="flex gap-1.5 mb-8">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            size={16}
                                            className={i < review.stars ? "fill-gold-dark text-gold-dark" : "text-gold-soft"}
                                        />
                                    ))}
                                </div>

                                <div className="relative">
                                    <span className="absolute -top-6 -left-4 text-6xl text-gold/10 font-serif">"</span>
                                    <p className="text-luxuryTextSecondary text-base leading-relaxed italic font-poppins font-light relative z-10">
                                        {review.comment}
                                    </p>
                                    <span className="absolute -bottom-10 -right-4 text-6xl text-gold/10 font-serif">"</span>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Navigation Handles */}
            <div className="flex justify-center gap-6 mt-16">
                <button
                    onClick={() => handleManualNav('left')}
                    className="w-16 h-16 rounded-full glassmorphism flex items-center justify-center text-gold-dark hover:bg-gold-gradient hover:text-white transition-all duration-500 hover:scale-110 shadow-luxury group"
                >
                    <ChevronLeft size={32} className="group-hover:-translate-x-1 transition-transform" />
                </button>
                <button
                    onClick={() => handleManualNav('right')}
                    className="w-16 h-16 rounded-full glassmorphism flex items-center justify-center text-gold-dark hover:bg-gold-gradient hover:text-white transition-all duration-500 hover:scale-110 shadow-luxury group"
                >
                    <ChevronRight size={32} className="group-hover:translate-x-1 transition-transform" />
                </button>
            </div>
        </div>
    );
};


export default ReviewSlider;
