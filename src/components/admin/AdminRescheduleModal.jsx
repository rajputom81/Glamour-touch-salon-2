import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, Loader2, Save, Info } from 'lucide-react';
import { supabase } from '@/lib/customSupabaseClient';
import { useToast } from '@/components/ui/use-toast';
import { BUSINESS_HOURS, BOOKING_CONFIG } from '@/constants/booking';

const AdminRescheduleModal = ({ appointment, isOpen, onClose, onRefresh }) => {
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);
    const [loadingSlots, setLoadingSlots] = useState(false);
    const [availableSlots, setAvailableSlots] = useState([]);
    const [formData, setFormData] = useState({
        date: appointment?.date || '',
        time: appointment?.time || '',
        artist: appointment?.artist || '',
        note: ''
    });

    const today = new Date().toISOString().split('T')[0];

    useEffect(() => {
        if (formData.date && appointment) {
            fetchAvailableSlots();
        }
    }, [formData.date]);

    const fetchAvailableSlots = async () => {
        setLoadingSlots(true);
        try {
            const { data: bookings, error } = await supabase
                .from('appointments')
                .select('time, id')
                .eq('date', formData.date)
                .neq('status', 'cancelled')
                .neq('id', appointment.id); // Exclude current appointment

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
            console.error('Error:', error);
            toast({ title: 'Error', description: 'Failed to load slots', variant: 'destructive' });
        } finally {
            setLoadingSlots(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.date || !formData.time) return;

        setLoading(true);
        try {
            // 1. Update appointment
            const { error: updateError } = await supabase
                .from('appointments')
                .update({
                    date: formData.date,
                    time: formData.time,
                    artist: formData.artist,
                    status: 'rescheduled'
                })
                .eq('id', appointment.id);

            if (updateError) throw updateError;

            // 2. Log history
            const { error: historyError } = await supabase
                .from('appointment_history')
                .insert([{
                    appointment_id: appointment.id,
                    action: 'reschedule',
                    old_data: { date: appointment.date, time: appointment.time },
                    new_data: { date: formData.date, time: formData.time },
                    notes: formData.note
                }]);

            if (historyError) {
                console.warn('History log failed, but appointment updated:', historyError);
            }

            toast({ title: 'Success', description: 'Appointment rescheduled successfully' });
            onRefresh();
            onClose();
        } catch (error) {
            console.error('Error:', error);
            toast({ title: 'Error', description: 'Failed to reschedule', variant: 'destructive' });
        } finally {
            setLoading(false);
        }
    };

    const isClosedDay = (dateStr) => {
        const date = new Date(dateStr);
        return BUSINESS_HOURS.closedDays.includes(date.getDay());
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-offwhite/90 backdrop-blur-md z-[100] flex items-center justify-center p-4">
            <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-white rounded-[32px] border border-gold/10 max-w-md w-full max-h-[85vh] flex flex-col overflow-hidden shadow-luxury relative"
            >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold-gradient opacity-[0.01] rounded-bl-full group-hover:opacity-[0.02] transition-opacity"></div>
                {/* Fixed Header */}
                <div className="p-10 border-b border-gold/10 bg-gold/[0.02] flex justify-between items-center shrink-0 relative z-10">
                    <h2 className="text-2xl font-playfair font-black text-luxuryText tracking-tight italic flex items-center gap-4">
                        <Calendar size={24} className="text-gold-dark opacity-60" /> Adjust Timing
                    </h2>
                    <button onClick={onClose} className="p-3 text-gold-dark opacity-30 hover:opacity-100 transition-opacity bg-white rounded-full shadow-sm border border-gold/10">
                        <X size={22} />
                    </button>
                </div>

                {/* Form with Scrollable Body and Fixed Footer */}
                <form onSubmit={handleSubmit} className="flex-1 flex flex-col min-h-0">
                    {/* Scrollable Body */}
                    <div className="flex-1 overflow-y-auto p-12 space-y-10 custom-scrollbar relative z-10">
                        <div className="space-y-4">
                            <label className="block text-gold-dark text-[10px] font-black uppercase tracking-[0.3em] ml-1">Preferred Date</label>
                            <input
                                type="date"
                                value={formData.date}
                                min={today}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value, time: '' })}
                                className="w-full px-8 py-5 bg-offwhite border border-gold/10 rounded-[22px] text-luxuryText focus:outline-none focus:border-gold/40 focus:shadow-luxury transition-all font-poppins text-sm shadow-inner"
                                required
                            />
                            {formData.date && isClosedDay(formData.date) && (
                                <p className="text-rose-500 text-[11px] font-black uppercase tracking-widest flex items-center gap-3 mt-3 px-2">
                                    <Info size={16} /> Salon Sanctuary is closed on Tuesdays.
                                </p>
                            )}
                        </div>

                        <div className="space-y-4">
                            <label className="block text-gold-dark text-[10px] font-black uppercase tracking-[0.3em] ml-1">Available Windows</label>
                            <div className="grid grid-cols-3 gap-4 pr-1">
                                {!formData.date ? (
                                    <div className="col-span-3 py-12 text-center text-gold-dark/30 text-[10px] uppercase tracking-[0.25em] font-black border border-dashed border-gold/20 rounded-[22px] bg-gold/[0.01]">Awaiting Date Selection</div>
                                ) : loadingSlots ? (
                                    <div className="col-span-3 py-12 flex flex-col items-center gap-5 text-gold-dark/40">
                                        <div className="w-10 h-10 rounded-full border-2 border-gold/20 border-t-gold-dark animate-spin"></div>
                                        <span className="text-[10px] uppercase tracking-[0.4em] font-black leading-none">Scanning Registry...</span>
                                    </div>
                                ) : availableSlots.length === 0 ? (
                                    <div className="col-span-3 py-12 text-center text-rose-500/60 text-[10px] uppercase tracking-[0.25em] font-black border border-dashed border-rose-100 rounded-[22px] bg-rose-50">Reservation Fully Occupied</div>
                                ) : (
                                    availableSlots.map(t => (
                                        <button
                                            key={t}
                                            type="button"
                                            onClick={() => setFormData({ ...formData, time: t })}
                                            className={`py-5 px-2 rounded-[18px] text-[10px] font-black transition-all duration-300 border uppercase tracking-[0.15em] ${formData.time === t ? 'bg-gold-gradient text-white border-gold/20 shadow-goldGlow scale-[1.05]' : 'bg-white border-gold/10 text-gold-dark/40 hover:border-gold/30 hover:bg-gold/[0.02] hover:text-gold-dark'}`}
                                        >
                                            {t}
                                        </button>
                                    ))
                                )}
                            </div>
                        </div>

                        <div className="space-y-4">
                            <label className="block text-gold-dark text-[10px] font-black uppercase tracking-[0.3em] ml-1">Assigned Artist</label>
                            <div className="grid grid-cols-2 gap-4">
                                {['Teena Chauhan', 'Krish Chauhan'].map((artist) => (
                                    <button
                                        key={artist}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, artist })}
                                        className={`py-5 px-2 rounded-[18px] text-[10px] font-black transition-all duration-300 border uppercase tracking-[0.15em] ${formData.artist === artist ? 'bg-gold-gradient text-white border-gold/20 shadow-goldGlow scale-[1.05]' : 'bg-white border-gold/10 text-gold-dark/40 hover:border-gold/30 hover:bg-gold/[0.02] hover:text-gold-dark'}`}
                                    >
                                        {artist}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-4">
                            <label className="block text-gold-dark text-[10px] font-black uppercase tracking-[0.3em] ml-1">Internal Log (Optional)</label>
                            <textarea
                                value={formData.note}
                                onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                                rows="3"
                                className="w-full px-8 py-5 bg-offwhite border border-gold/10 rounded-[22px] text-luxuryText placeholder-gold-dark/30 focus:outline-none focus:border-gold/40 focus:shadow-luxury transition-all font-poppins text-sm resize-none shadow-inner"
                                placeholder="State the reason for adjustment..."
                            ></textarea>
                        </div>
                    </div>

                    {/* Fixed Footer */}
                    <div className="p-10 border-t border-gold/10 bg-gold/[0.02] flex gap-6 shrink-0 relative z-10">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-5 bg-white border border-gold/10 text-gold-dark opacity-60 font-black uppercase tracking-[0.4em] text-[10px] rounded-[22px] hover:opacity-100 hover:bg-gold/[0.02] transition-all"
                        >
                            Retreat
                        </button>
                        <button
                            type="submit"
                            disabled={loading || !formData.date || !formData.time || isClosedDay(formData.date)}
                            className="flex-2 py-5 bg-gold-gradient text-white font-black uppercase tracking-[0.4em] text-[10px] rounded-[22px] hover:shadow-goldGlow transition-all shadow-luxury disabled:opacity-30 disabled:translate-y-0 flex items-center justify-center gap-4 px-10"
                        >
                            {loading ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
                            Confirm Adjustment
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default AdminRescheduleModal;
