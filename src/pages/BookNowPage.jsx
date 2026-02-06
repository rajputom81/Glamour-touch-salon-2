import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '@/lib/customSupabaseClient';
import { useToast } from '@/components/ui/use-toast';
import { SERVICES, BUSINESS_HOURS, BOOKING_CONFIG } from '@/constants/booking';
import GetInTouchSection from '@/components/GetInTouchSection';
import { ChevronRight, ChevronLeft, Calendar, Clock, User, CheckCircle2, Loader2, Info } from 'lucide-react';

const BookNowPage = () => {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);
  const [availableSlots, setAvailableSlots] = useState([]);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    categoryId: '',
    serviceId: '',
    date: '',
    time: '',
    artist: '',
    message: ''
  });

  const selectedCategory = SERVICES.find(s => s.id === formData.categoryId);
  const selectedService = selectedCategory?.subServices.find(s => s.id === formData.serviceId);

  // Generate date constraints
  const today = new Date();
  const minDate = today.toISOString().split('T')[0];
  const maxDate = new Date(today.getTime() + (BOOKING_CONFIG.advanceBookingDays * 24 * 60 * 60 * 1000)).toISOString().split('T')[0];

  // Effect to fetch slots when date or service changes
  useEffect(() => {
    if (formData.date && formData.serviceId) {
      fetchAvailableSlots();
    }
  }, [formData.date, formData.serviceId]);

  const fetchAvailableSlots = async () => {
    setIsLoadingSlots(true);
    try {
      const { data: bookings, error } = await supabase
        .from('appointments')
        .select('time, service')
        .eq('date', formData.date)
        .neq('status', 'cancelled');

      if (error) throw error;

      const slots = [];
      let current = new Date(`${formData.date}T${BUSINESS_HOURS.start}`);
      const end = new Date(`${formData.date}T${BUSINESS_HOURS.end}`);

      while (current < end) {
        const timeStr = current.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
        const concurrentBookings = bookings?.filter(b => b.time === timeStr).length || 0;

        if (concurrentBookings < BOOKING_CONFIG.maxBookingsPerSlot) {
          slots.push(timeStr);
        }
        current.setMinutes(current.getMinutes() + 30);
      }

      setAvailableSlots(slots);
    } catch (error) {
      console.error('Error fetching slots:', error);
      toast({
        title: 'Error',
        description: 'Failed to load available time slots.',
        variant: 'destructive'
      });
    } finally {
      setIsLoadingSlots(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (name === 'date') {
      setFormData(prev => ({ ...prev, time: '' }));
    }
  };

  const handleCategorySelect = (id) => {
    setFormData(prev => ({ ...prev, categoryId: id, serviceId: '', time: '' }));
  };

  const handleServiceSelect = (id) => {
    setFormData(prev => ({ ...prev, serviceId: id, time: '' }));
    setStep(2);
  };

  const nextStep = () => {
    if (step === 2 && (!formData.date || !formData.time)) {
      toast({ title: 'Required', description: 'Please select a date and time.', variant: 'destructive' });
      return;
    }
    setStep(prev => prev + 1);
  };

  const prevStep = () => setStep(prev => prev - 1);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.email) {
      toast({ title: 'Error', description: 'Please fill in all contact details.', variant: 'destructive' });
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('appointments')
        .insert([{
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          category: selectedCategory?.name,
          service: selectedService?.name,
          artist: formData.artist,
          date: formData.date,
          time: formData.time,
          message: formData.message,
          status: 'pending'
        }]);

      if (error) throw error;
      setStep(4);
    } catch (error) {
      console.error('Error:', error);
      toast({
        title: 'Error',
        description: 'Failed to book appointment. Please try again.',
        variant: 'destructive'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const isClosedDay = (dateStr) => {
    const date = new Date(dateStr);
    return BUSINESS_HOURS.closedDays.includes(date.getDay());
  };

  return (
    <>
      <Helmet>
        <title>Book Appointment - Glamour Touch Salon & Academy</title>
        <meta name="description" content="Book your luxury appointment online for hair services and professional academy consultations at Glamour Touch." />
      </Helmet>

      <div className="min-h-screen pt-20 bg-offwhite">
        <section className="py-24 px-4 overflow-hidden">
          <div className="max-w-5xl mx-auto">
            {step < 4 && (
              <div className="text-center mb-20">
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-gold-dark font-poppins font-bold uppercase tracking-[0.5em] text-[10px] mb-4 block"
                >
                  Indulgence Awaits
                </motion.span>
                <h1 className="text-5xl md:text-7xl font-playfair font-bold text-luxuryText mb-12 tracking-tight">Reserve Your <span className="text-gold-gradient italic">Experience</span></h1>

                <div className="flex justify-center items-center gap-6 relative max-w-md mx-auto">
                  <div className="absolute top-1/2 left-0 w-full h-px bg-gold/10 -translate-y-1/2 -z-10"></div>
                  {[1, 2, 3].map((s) => (
                    <div key={s} className="flex flex-col items-center gap-3 relative z-10">
                      <div className={`w-14 h-14 rounded-full flex items-center justify-center font-playfair font-bold text-lg transition-all duration-700 ${step >= s ? 'bg-gold-gradient text-black scale-110 shadow-luxury' : 'bg-white text-luxuryText border border-gold/10 shadow-sm'}`}>
                        {s}
                      </div>
                      <span className={`text-[9px] uppercase tracking-[0.3em] font-poppins font-bold ${step === s ? 'text-luxuryText' : 'text-luxuryText/50'}`}>
                        {s === 1 && "Selection"}
                        {s === 2 && "Schedule"}
                        {s === 3 && "Details"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <motion.div
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="luxury-card p-10 md:p-16 relative overflow-hidden"
            >
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8"
                  >
                    {!formData.categoryId ? (
                      SERVICES.map((category, idx) => (
                        <motion.button
                          key={category.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          onClick={() => handleCategorySelect(category.id)}
                          className="p-0 rounded-premium border text-left transition-all duration-500 group relative overflow-hidden bg-white/50 border-gold/10 hover:border-gold/30 hover:bg-white hover:shadow-luxury"
                        >
                          <div className="h-48 overflow-hidden relative">
                            <img src={category.image} alt={category.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                            <div className="absolute bottom-6 left-6">
                              <h3 className="text-2xl font-playfair font-bold text-white tracking-tight">{category.name}</h3>
                              <span className="text-gold-soft text-[10px] font-bold uppercase tracking-[0.2em]">{category.subServices.length} Services</span>
                            </div>
                          </div>
                        </motion.button>
                      ))
                    ) : (
                      <div className="col-span-1 md:col-span-2 space-y-8">
                        <div className="flex items-center justify-between border-b border-gold/10 pb-6">
                          <div>
                            <button onClick={() => setFormData(prev => ({ ...prev, categoryId: '' }))} className="text-gold-dark text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 mb-2 hover:translate-x-[-4px] transition-transform">
                              <ChevronLeft size={14} /> Back to Categories
                            </button>
                            <h3 className="text-3xl font-playfair font-bold text-luxuryText">{selectedCategory?.name}</h3>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {selectedCategory?.subServices.map((service, idx) => (
                            <motion.button
                              key={service.id}
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: idx * 0.05 }}
                              onClick={() => handleServiceSelect(service.id)}
                              className={`p-8 rounded-premium border text-left transition-all duration-300 group relative overflow-hidden ${formData.serviceId === service.id ? 'bg-gold-gradient border-transparent text-white shadow-luxury' : 'bg-white border-gold/10 hover:border-gold/30 hover:shadow-md'}`}
                            >
                              <div className="flex justify-between items-start mb-4">
                                <h4 className={`text-xl font-playfair font-bold ${formData.serviceId === service.id ? 'text-white' : 'text-luxuryText'}`}>{service.name}</h4>
                                <span className={`font-poppins font-bold ${formData.serviceId === service.id ? 'text-white' : 'text-gold-dark'}`}>{service.price}</span>
                              </div>
                              <div className="flex items-center gap-3">
                                <Clock size={14} className={formData.serviceId === service.id ? 'text-white/70' : 'text-gold-dark/60'} />
                                <span className={`text-[10px] uppercase tracking-widest font-bold ${formData.serviceId === service.id ? 'text-white/70' : 'text-luxuryTextSecondary/60'}`}>{service.duration} MINS</span>
                              </div>
                            </motion.button>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-12"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                      <div className="space-y-6">
                        <label className="block text-gold-dark text-[10px] font-bold uppercase tracking-[0.3em] ml-1">Select Date</label>
                        <div className="relative group">
                          <input
                            type="date"
                            name="date"
                            value={formData.date}
                            min={minDate}
                            max={maxDate}
                            onChange={handleChange}
                            className="w-full px-8 py-6 bg-white/50 border border-gold/10 rounded-premium text-luxuryText focus:bg-white focus:border-gold/30 focus:shadow-luxury outline-none transition-all duration-300 appearance-none cursor-pointer"
                          />
                          <Calendar size={20} className="absolute right-6 top-1/2 -translate-y-1/2 text-gold-dark pointer-events-none group-focus-within:scale-110 transition-transform" />
                        </div>
                        {formData.date && isClosedDay(formData.date) && (
                          <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-rose-500 text-[11px] mt-3 flex items-center gap-2 italic bg-rose-50 p-3 rounded-xl border border-rose-100">
                            <Info size={14} /> Our sanctuary is closed on this day.
                          </motion.p>
                        )}
                        <div className="p-6 bg-gold/[0.03] border border-gold/10 rounded-premium">
                          <p className="text-luxuryTextSecondary text-xs font-poppins font-medium leading-relaxed">
                            <span className="text-gold-dark font-bold uppercase tracking-widest block mb-2">Service Hours</span>
                            {BUSINESS_HOURS.days}: {BUSINESS_HOURS.start} - {BUSINESS_HOURS.end}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-6">
                        <label className="block text-gold-dark text-[10px] font-bold uppercase tracking-[0.3em] ml-1">Available Interludes</label>
                        <div className="grid grid-cols-3 gap-3 max-h-[350px] overflow-y-auto pr-4 custom-scrollbar">
                          {!formData.date ? (
                            <div className="col-span-3 py-16 text-center text-luxuryTextSecondary/40 italic font-poppins font-light bg-gold/[0.01] rounded-premium border border-dashed border-gold/10">Select a date to view availability</div>
                          ) : isLoadingSlots ? (
                            <div className="col-span-3 py-16 flex flex-col items-center gap-4 text-gold-dark">
                              <Loader2 className="animate-spin" size={32} />
                              <span className="text-[10px] font-poppins font-bold uppercase tracking-[0.2em]">Curating Slots...</span>
                            </div>
                          ) : availableSlots.length === 0 ? (
                            <div className="col-span-3 py-16 text-center text-rose-400 italic bg-rose-50/50 rounded-premium">Fully booked for this date</div>
                          ) : (
                            availableSlots.map(t => (
                              <button
                                key={t}
                                onClick={() => setFormData(prev => ({ ...prev, time: t }))}
                                className={`py-4 px-3 rounded-xl text-[11px] font-poppins font-bold transition-all duration-300 border ${formData.time === t ? 'bg-gold-gradient text-white border-transparent shadow-luxury scale-105' : 'bg-white/50 border-gold/10 text-luxuryTextSecondary hover:border-gold/30 hover:bg-white'}`}
                              >
                                {t}
                              </button>
                            ))
                          )}
                        </div>
                        {formData.time && (
                          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mt-6 p-6 bg-white border border-gold/10 rounded-premium shadow-luxury flex items-center justify-between">
                            <div>
                              <p className="text-gold-dark text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Current Curation</p>
                              <span className="text-luxuryText font-playfair font-bold text-lg">{selectedService?.name}</span>
                            </div>
                            <span className="text-gold-dark font-poppins font-bold text-xs">{selectedService?.duration} MINS</span>
                          </motion.div>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col-reverse sm:flex-row items-center sm:justify-between gap-8 pt-10 border-t border-gold/10">
                      <button onClick={prevStep} className="flex items-center gap-3 text-gold-dark hover:text-gold transition-colors uppercase text-[10px] font-bold tracking-[0.3em] group w-full sm:w-auto justify-center">
                        <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Back to Selection
                      </button>
                      <button
                        onClick={nextStep}
                        disabled={!formData.date || !formData.time || isClosedDay(formData.date)}
                        className="luxury-button group w-full sm:w-auto !inline-flex !flex-row items-center justify-center gap-3 px-10 py-5 text-xs whitespace-nowrap disabled:opacity-30 disabled:scale-100"
                      >
                        <span className="leading-none">Proceed to Details</span>

                        <ChevronRight
                          size={18}
                          className="shrink-0 transition-transform duration-300 group-hover:translate-x-1.5"
                        />
                      </button>

                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-12"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                      <div className="space-y-8">
                        <div className="space-y-3">
                          <label className="block text-gold-dark text-[10px] font-bold uppercase tracking-[0.3em] ml-1">Full Name</label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your Name"
                            className="w-full px-8 py-5 bg-white/50 border border-gold/10 rounded-premium text-luxuryText focus:bg-white focus:border-gold/30 focus:shadow-luxury outline-none transition-all duration-300"
                          />
                        </div>
                        <div className="space-y-3">
                          <label className="block text-gold-dark text-[10px] font-bold uppercase tracking-[0.3em] ml-1">Phone Number</label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+91"
                            className="w-full px-8 py-5 bg-white/50 border border-gold/10 rounded-premium text-luxuryText focus:bg-white focus:border-gold/30 focus:shadow-luxury outline-none transition-all duration-300"
                          />
                        </div>
                        <div className="space-y-3">
                          <label className="block text-gold-dark text-[10px] font-bold uppercase tracking-[0.3em] ml-1">Email Address</label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="email@example.com"
                            className="w-full px-8 py-5 bg-white/50 border border-gold/10 rounded-premium text-luxuryText focus:bg-white focus:border-gold/30 focus:shadow-luxury outline-none transition-all duration-300"
                          />
                        </div>
                      </div>

                      <div className="space-y-8">
                        <div className="space-y-3">
                          <label className="block text-gold-dark text-[10px] font-bold uppercase tracking-[0.3em] ml-1">Select Artist</label>
                          <div className="grid grid-cols-2 gap-4">
                            {['Teena Chauhan', 'Krish Chauhan'].map((artist) => (
                              <button
                                key={artist}
                                type="button"
                                onClick={() => setFormData({ ...formData, artist })}
                                className={`px-4 py-5 rounded-premium border text-[10px] font-bold uppercase tracking-widest transition-all duration-300 ${formData.artist === artist ? 'bg-gold-gradient text-white border-transparent shadow-luxury' : 'bg-white/50 border-gold/10 text-luxuryText hover:border-gold/30'}`}
                              >
                                {artist}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-3">
                          <label className="block text-gold-dark text-[10px] font-bold uppercase tracking-[0.3em] ml-1">Personal Requests</label>
                          <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Tell us about any specific requirements for your visit..."
                            rows="7"
                            className="w-full px-8 py-6 bg-white/50 border border-gold/10 rounded-premium text-luxuryText focus:bg-white focus:border-gold/30 focus:shadow-luxury outline-none transition-all duration-300 resize-none h-[140px]"
                          ></textarea>
                        </div>
                      </div>
                    </div>

                    <div className="p-10 bg-luxuryText text-white rounded-premium shadow-luxury relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-gold/20 transition-all duration-700"></div>
                      <h4 className="text-gold font-bold uppercase tracking-[0.4em] text-[10px] mb-8 relative z-10">Reservation Summary</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-5 gap-10 relative z-10 text-center sm:text-left">
                        <div className="space-y-2">
                          <p className="text-white/40 uppercase text-[9px] font-poppins font-bold tracking-widest">Category</p>
                          <p className="text-xl font-playfair font-bold text-white uppercase tracking-tight">{selectedCategory?.name}</p>
                        </div>
                        <div className="space-y-2">
                          <p className="text-white/40 uppercase text-[9px] font-poppins font-bold tracking-widest">Service</p>
                          <p className="text-xl font-playfair font-bold text-gold uppercase tracking-tight">{selectedService?.name}</p>
                        </div>
                        <div className="space-y-2">
                          <p className="text-white/40 uppercase text-[9px] font-poppins font-bold tracking-widest">Investment</p>
                          <p className="text-xl font-playfair font-bold text-white">{selectedService?.price}</p>
                        </div>
                        <div className="space-y-2">
                          <p className="text-white/40 uppercase text-[9px] font-poppins font-bold tracking-widest">Date & Time</p>
                          <p className="text-xl font-playfair font-bold text-white">{new Date(formData.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} @ {formData.time}</p>
                        </div>
                        <div className="space-y-2">
                          <p className="text-white/40 uppercase text-[9px] font-poppins font-bold tracking-widest">Artist</p>
                          <p className="text-xl font-playfair font-bold text-white italic">{formData.artist || 'Any Artist'}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col-reverse sm:flex-row items-center sm:justify-between gap-8 pt-10 border-t border-gold/10">
                      <button onClick={prevStep} className="flex items-center gap-3 text-gold-dark hover:text-gold transition-colors uppercase text-[10px] font-bold tracking-[0.3em] group w-full sm:w-auto justify-center">
                        <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Back to Schedule
                      </button>
                      <button
                        onClick={handleSubmit}
                        disabled={isSubmitting || !formData.name || !formData.phone || !formData.email}
                        className="luxury-button group w-full sm:w-auto !inline-flex !flex-row items-center justify-center gap-3 px-14 py-6 text-sm whitespace-nowrap disabled:opacity-30"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="animate-spin shrink-0" size={20} />
                            <span className="leading-none">Securing Appointment...</span>
                          </>
                        ) : (
                          <>
                            <span className="leading-none">Confirm Reservation</span>

                            <CheckCircle2
                              size={20}
                              className="shrink-0 transition-transform duration-300 group-hover:scale-110"
                            />
                          </>
                        )}
                      </button>

                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', damping: 20 }}
                    className="text-center py-16"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                      className="w-24 h-24 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-10 border border-gold/20"
                    >
                      <CheckCircle2 size={48} className="text-gold-dark" />
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl font-playfair font-bold text-luxuryText mb-6 tracking-tight italic">Elegance awaits you.</h2>
                    <p className="text-luxuryTextSecondary max-w-lg mx-auto mb-12 font-poppins font-light leading-relaxed text-lg">
                      Thank you, <span className="text-luxuryText font-bold">{formData.name}</span>. Your request for <span className="text-gold-dark font-bold uppercase tracking-wider">{selectedService?.name}</span> {formData.artist && <span>with <span className="text-gold-dark font-bold">{formData.artist}</span></span>} is being processed with the utmost care.
                    </p>

                    <div className="bg-white border border-gold/10 rounded-premium p-10 max-w-md mx-auto mb-16 shadow-luxury">
                      <span className="inline-block px-5 py-2 bg-gold-gradient text-white rounded-full text-[10px] font-poppins font-bold uppercase tracking-[0.3em] mb-6 shadow-luxury">
                        Reservation Pending
                      </span>
                      <p className="text-luxuryTextSecondary text-xs leading-relaxed font-poppins italic">
                        Our master consultants will contact you within 2-4 business hours to finalize your luxury visit.
                      </p>
                    </div>

                    <button
                      onClick={() => window.location.href = '/'}
                      className="luxury-button px-16 py-6 text-lg"
                    >
                      Begin Your Journey Home
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        <GetInTouchSection />
      </div>
    </>
  );
};

export default BookNowPage;