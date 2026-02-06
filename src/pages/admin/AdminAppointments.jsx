import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Trash2, Eye, Search, Calendar, Clock, User, Mail, Phone,
  MessageSquare, MoreVertical, CheckCircle2, XCircle,
  CalendarClock, UserMinus, Filter, Download, Volume2, VolumeX
} from 'lucide-react';
import { supabase } from '@/lib/customSupabaseClient';
import { useToast } from '@/components/ui/use-toast';
import AdminRescheduleModal from '@/components/admin/AdminRescheduleModal';
import { SERVICES } from '@/constants/booking';
import { NOTIFICATION_SOUND } from '@/constants/admin';

const STATUS_CONFIG = {
  pending: { label: 'Awaiting Review', color: 'bg-gold-light/20 text-gold-dark border-gold/20' },
  confirmed: { label: 'Confirmed', color: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
  completed: { label: 'Completed', color: 'bg-stone-50 text-stone-500 border-stone-200' },
  cancelled: { label: 'Cancelled', color: 'bg-rose-50 text-rose-500 border-rose-100' },
  rescheduled: { label: 'Rescheduled', color: 'bg-sky-50 text-sky-600 border-sky-100' },
  noshow: { label: 'No Show', color: 'bg-stone-100 text-stone-600 border-stone-200' }
};

const AdminAppointments = () => {
  const { toast } = useToast();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [serviceFilter, setServiceFilter] = useState('all');
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [rescheduleAppointment, setRescheduleAppointment] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);
  const [menuConfig, setMenuConfig] = useState({ top: 0, left: 0 });
  const [isMuted, setIsMuted] = useState(() => {
    return localStorage.getItem('admin_muted') === 'true';
  });

  // Dedicated refs for robust notification tracking
  const lastSeenIdRef = useRef(null);
  const lastSeenTimestampRef = useRef(null);
  const isMutedRef = useRef(isMuted);
  const [lastSoundTime, setLastSoundTime] = useState(0);

  // Helper to update menu position in real-time
  const updateMenuPosition = () => {
    if (!activeMenu) return;
    const trigger = document.getElementById(`menu-trigger-${activeMenu}`);
    if (!trigger) {
      setActiveMenu(null);
      return;
    }

    const rect = trigger.getBoundingClientRect();
    const menuWidth = 224; // w-56
    const menuHeight = 320;
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    const margin = 12;

    // Initial preferred position (Downward)
    let top = rect.bottom + 8;
    let left = rect.right - menuWidth;

    // Fluid Shifting (Vertical)
    // If the menu would overflow the bottom, shift it up just enough
    if (top + menuHeight + margin > windowHeight) {
      top = windowHeight - menuHeight - margin;
    }

    // Clamp Top (cannot be above margin)
    top = Math.max(margin, top);

    // Horizontal Clamping
    left = Math.max(margin, Math.min(windowWidth - menuWidth - margin, left));

    setMenuConfig({ top, left });
  };

  // Follow trigger on scroll or resize
  useEffect(() => {
    if (activeMenu) {
      updateMenuPosition(); // Initial position
      window.addEventListener('scroll', updateMenuPosition, true);
      window.addEventListener('resize', updateMenuPosition);
    }
    return () => {
      window.removeEventListener('scroll', updateMenuPosition, true);
      window.removeEventListener('resize', updateMenuPosition);
    };
  }, [activeMenu]);
  // Sync mute ref with state
  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    // 1. Initial Load & Notification Tracker Setup
    const setupDashboard = async () => {
      // First, fetch the truly newest appointment for tracking (ignoring display sort)
      const { data: trackData } = await supabase
        .from('appointments')
        .select('id, created_at')
        .order('created_at', { ascending: false })
        .limit(1);

      if (trackData?.[0]) {
        lastSeenIdRef.current = trackData[0].id;
        lastSeenTimestampRef.current = trackData[0].created_at;
        console.log('🔔 Notification Tracker Initialized:', {
          id: trackData[0].id,
          timestamp: trackData[0].created_at
        });
      }

      // Then load initial data for display
      await fetchAppointments(true);
    };

    setupDashboard();

    // 2. Setup 5-second polling
    const interval = setInterval(() => {
      checkForNewAppointments();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const checkForNewAppointments = async () => {
    try {
      // Fetch latest chronologically to compare against tracker
      const { data, error } = await supabase
        .from('appointments')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10);

      if (error) throw error;
      if (!data || data.length === 0) return;

      const latestApt = data[0];
      const prevId = lastSeenIdRef.current;
      const prevTimestamp = lastSeenTimestampRef.current;

      console.log('🔍 Checking for new appointments...', {
        latestId: latestApt.id,
        trackingId: prevId
      });

      // Condition for truly new data: Newest ID is different AND newer than last seen timestamp
      if (prevId && latestApt.id !== prevId && latestApt.created_at > prevTimestamp) {

        // Filter for PENDING appointments that are newer than our tracker
        const newPendings = data.filter(apt =>
          apt.status === 'pending' &&
          apt.created_at > prevTimestamp &&
          apt.id !== prevId
        );

        if (newPendings.length > 0) {
          console.log('🎉 Genuinely new appointments detected:', newPendings.length);
          handleNewAppointment(newPendings[0]); // Batch sound/toast
        } else {
          console.log('ℹ️ New records found but none are PENDING. Updating tracker silently.');
        }

        // Update tracking refs to the absolute newest record
        lastSeenIdRef.current = latestApt.id;
        lastSeenTimestampRef.current = latestApt.created_at;

        // Refresh UI silently
        fetchAppointments(false);
      } else if (!prevId && latestApt.id) {
        // Safe fallback for initialization if it somehow missed the first load
        lastSeenIdRef.current = latestApt.id;
        lastSeenTimestampRef.current = latestApt.created_at;
      }
    } catch (error) {
      console.error('Polling error:', error);
    }
  };

  const handleNewAppointment = (newApt) => {
    // 1. Play sound if not muted (Throttle: play once every 5 seconds)
    const now = Date.now();
    if (!isMutedRef.current && now - lastSoundTime > 5000) {
      const audio = new Audio(NOTIFICATION_SOUND);
      audio.play().catch(e => console.log('Audio playback failed (interaction required):', e));
      setLastSoundTime(now);
    }

    // 2. Show Toast
    toast({
      title: 'New Appointment',
      description: `${newApt.name} just booked ${newApt.service}!`,
      className: 'bg-white text-black font-bold uppercase tracking-widest'
    });
  };

  const toggleMute = () => {
    setIsMuted(prev => {
      localStorage.setItem('admin_muted', (!prev).toString());
      return !prev;
    });
  };

  const fetchAppointments = async (withLoading = true) => {
    try {
      if (withLoading) setLoading(true);
      const { data, error } = await supabase
        .from('appointments')
        .select('*');

      if (error) throw error;

      // Custom operational sorting
      const todayStr = new Date().toLocaleDateString('en-CA');
      const sortedData = (data || []).sort((a, b) => {
        const aIsPast = a.date < todayStr;
        const bIsPast = b.date < todayStr;

        // Both are upcoming (including today)
        if (!aIsPast && !bIsPast) {
          if (a.date !== b.date) return a.date.localeCompare(b.date);
          return a.time.localeCompare(b.time);
        }

        // Upcoming before Past
        if (!aIsPast && bIsPast) return -1;
        if (aIsPast && !bIsPast) return 1;

        // Both are past - show most recent past first
        if (a.date !== b.date) return b.date.localeCompare(a.date);
        return b.time.localeCompare(a.time);
      });

      setAppointments(sortedData);
      return sortedData;
    } catch (error) {
      console.error('Error:', error);
      toast({ title: 'Error', description: 'Failed to fetch appointments', variant: 'destructive' });
    } finally {
      if (withLoading) setLoading(false);
    }
  };

  const updateStatus = async (id, newStatus, currentApt) => {
    try {
      const { error } = await supabase
        .from('appointments')
        .update({ status: newStatus })
        .eq('id', id);

      if (error) throw error;

      // Log status change
      await supabase.from('appointment_history').insert([{
        appointment_id: id,
        action: 'status_change',
        old_data: { status: currentApt.status },
        new_data: { status: newStatus },
        notes: `Status changed from ${currentApt.status} to ${newStatus}`
      }]);

      toast({
        title: 'Status Updated',
        description: `Appointment marked as ${newStatus}`
      });
      fetchAppointments();
    } catch (error) {
      console.error('Error:', error);
      toast({ title: 'Error', description: 'Failed to update status', variant: 'destructive' });
    }
    setActiveMenu(null);
  };

  const handleDelete = async (id, status) => {
    if (status !== 'pending' && status !== 'cancelled') {
      toast({
        title: 'Not Allowed',
        description: 'Only Pending or Cancelled appointments can be deleted.',
        variant: 'destructive'
      });
      return;
    }

    if (!window.confirm('Are you sure you want to delete this appointment?')) return;

    try {
      const { error } = await supabase.from('appointments').delete().eq('id', id);
      if (error) throw error;
      toast({ title: 'Success', description: 'Appointment deleted successfully' });
      fetchAppointments();
    } catch (error) {
      console.error('Error:', error);
      toast({ title: 'Error', description: 'Failed to delete appointment', variant: 'destructive' });
    }
    setActiveMenu(null);
  };

  const filteredAppointments = appointments.filter((apt) => {
    const matchesSearch =
      apt.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.phone?.includes(searchTerm);

    const matchesStatus = statusFilter === 'all' || apt.status === statusFilter;
    const matchesService = serviceFilter === 'all' || apt.service === serviceFilter;

    let matchesDate = true;
    const todayStr = new Date().toLocaleDateString('en-CA');
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toLocaleDateString('en-CA');

    if (dateFilter === 'today') {
      matchesDate = apt.date === todayStr;
    } else if (dateFilter === 'tomorrow') {
      matchesDate = apt.date === tomorrowStr;
    }

    return matchesSearch && matchesStatus && matchesService && matchesDate;
  });

  const isToday = (dateStr) => {
    const todayStr = new Date().toLocaleDateString('en-CA');
    return dateStr === todayStr;
  };

  const getServiceDuration = (serviceName) => {
    return SERVICES.find(s => s.name === serviceName)?.duration || 60;
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96 gap-6">
        <div className="relative">
          <div className="w-16 h-16 rounded-full border-2 border-gold/10 border-t-gold animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full bg-gold/5 blur-sm"></div>
          </div>
        </div>
        <p className="text-gold-dark text-[10px] uppercase tracking-[0.4em] font-bold animate-pulse">Refining Excellence...</p>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10">
        <div>
          <h1 className="text-6xl font-playfair font-black text-luxuryText tracking-tighter italic">Reservations</h1>
          <div className="flex items-center gap-4 mt-3">
            <div className="h-px w-12 bg-gold-gradient"></div>
            <p className="text-gold-dark text-[10px] font-black uppercase tracking-[0.4em]">Operational Excellence Dashboard</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto">
          <div className="relative flex-1 lg:flex-none group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-dark opacity-30 group-focus-within:opacity-100 transition-opacity" size={17} />
            <input
              type="text"
              placeholder="Search appointments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full lg:w-80 pl-12 pr-6 py-5 bg-white border border-gold/10 rounded-[22px] text-luxuryText placeholder-gold-dark/30 focus:outline-none focus:border-gold/40 focus:shadow-luxury transition-all text-sm font-poppins shadow-sm"
            />
          </div>

          <div className="flex items-center gap-2 p-1.5 bg-offwhite-dark border border-gold/10 rounded-[22px] shadow-inner">
            {['all', 'pending', 'confirmed'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-6 py-3 rounded-[18px] text-[10px] font-black uppercase tracking-[0.15em] transition-all duration-300 ${statusFilter === status
                  ? 'bg-white text-gold-dark shadow-luxury border border-gold/10 scale-[1.02]'
                  : 'text-luxuryTextSecondary border border-transparent hover:text-gold-dark'
                  }`}
              >
                {status}
              </button>
            ))}
          </div>

          <button
            onClick={toggleMute}
            className={`p-5 border rounded-[22px] transition-all duration-500 shadow-sm ${isMuted ? 'bg-rose-50 border-rose-100 text-rose-500' : 'bg-white border-gold/10 text-gold-dark hover:shadow-luxury hover:border-gold/30'}`}
            title={isMuted ? "Unmute Notifications" : "Mute Notifications"}
          >
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
        </div>
      </div>

      <div className="bg-white border border-gold/10 rounded-[40px] overflow-hidden shadow-luxury relative group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold-gradient opacity-[0.01] rounded-bl-full pointer-events-none transition-opacity group-hover:opacity-[0.03]"></div>
        <div className="overflow-x-auto overflow-y-visible">
          <table className="w-full text-left border-collapse min-w-[1000px] font-poppins">
            <thead className="bg-offwhite-dark text-gold-dark text-[10px] uppercase tracking-[0.25em] font-black border-b border-gold/10">
              <tr>
                <th className="p-10">Client Profile</th>
                <th className="p-10">Service Detail</th>
                <th className="p-10">Master Artist</th>
                <th className="p-10">Timing Focus</th>
                <th className="p-10 text-center">Protocol Status</th>
                <th className="p-10 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gold/5 bg-white">
              {filteredAppointments.map((appointment, index) => (
                <motion.tr
                  key={appointment.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.03 }}
                  className={`group hover:bg-gold/[0.02] transition-all relative ${isToday(appointment.date) ? 'bg-gold/[0.01] border-l-4 border-l-gold-dark' : ''}`}
                >
                  <td className="p-10">
                    <div className="flex items-center gap-5">
                      <div className="w-14 h-14 rounded-[20px] bg-gold-gradient flex items-center justify-center text-black font-black text-sm shadow-goldGlow shrink-0 ring-4 ring-gold/5">
                        {appointment.name?.charAt(0)}
                      </div>
                      <div className="space-y-1">
                        <div className="font-playfair font-black text-elegant-blue text-xl tracking-tight leading-none italic">{appointment.name}</div>
                        <div className="flex items-center gap-2 text-[11px] text-southeast-red font-bold tracking-[0.05em]">
                          <Phone size={12} className="text-southeast-red opacity-60" /> {appointment.phone}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-10">
                    <div className="space-y-2">
                      <span className="inline-flex items-center px-5 py-2 rounded-[14px] bg-gold/[0.04] border border-gold/10 text-gold-dark text-[11px] font-black uppercase tracking-widest shadow-sm">
                        {appointment.service}
                      </span>
                      <p className="text-[10px] text-luxuryTextSecondary/60 font-black uppercase tracking-[0.1em] flex items-center gap-2 px-1">
                        <Clock size={12} className="text-gold-dark opacity-40" /> {getServiceDuration(appointment.service)} MINS CARE
                      </p>
                    </div>
                  </td>
                  <td className="p-10">
                    {appointment.artist ? (
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-gold-dark font-black text-[10px] border border-gold/20">
                          {appointment.artist.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="text-luxuryText font-bold text-sm tracking-tight">{appointment.artist}</span>
                      </div>
                    ) : (
                      <span className="text-luxuryTextSecondary/40 text-[10px] uppercase font-black tracking-widest italic">Not Specified</span>
                    )}
                  </td>
                  <td className="p-10">
                    <div className="flex flex-col gap-3">
                      <span className={`text-luxuryText font-black text-base flex items-center gap-3 ${isToday(appointment.date) ? 'text-gold-dark' : ''}`}>
                        <Calendar size={16} className="text-gold-dark opacity-40" />
                        {new Date(appointment.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                      <span className="text-luxuryTextSecondary font-bold text-xs flex items-center gap-3 uppercase tracking-widest">
                        <Clock size={16} className="text-gold-dark opacity-40" /> {appointment.time}
                      </span>
                    </div>
                  </td>
                  <td className="p-10 text-center">
                    <span className={`px-6 py-2.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border shadow-sm transition-all duration-500 whitespace-nowrap ${STATUS_CONFIG[appointment.status || 'pending'].color}`}>
                      {STATUS_CONFIG[appointment.status || 'pending'].label}
                    </span>
                  </td>
                  <td className="p-10 text-right relative">
                    <div className="inline-block relative">
                      <button
                        id={`menu-trigger-${appointment.id}`}
                        onClick={() => setActiveMenu(activeMenu === appointment.id ? null : appointment.id)}
                        className="p-5 bg-white hover:bg-gold-gradient hover:text-white text-gold-dark rounded-[22px] transition-all duration-300 border border-gold/10 shadow-sm hover:shadow-goldGlow flex items-center justify-center"
                      >
                        <MoreVertical size={20} />
                      </button>

                      {activeMenu === appointment.id && createPortal(
                        <div
                          className="fixed inset-0 z-[999]"
                          onClick={() => setActiveMenu(null)}
                        >
                          <AnimatePresence>
                            <motion.div
                              initial={{ opacity: 0, scale: 0.9, y: -10 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.9, y: -10 }}
                              style={{
                                top: menuConfig.top,
                                left: menuConfig.left,
                                position: 'fixed',
                                zIndex: 1000
                              }}
                              className="w-56 bg-white border border-gold/10 rounded-[20px] shadow-2xl p-2 overflow-hidden backdrop-blur-xl pointer-events-auto"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <button
                                onClick={() => { setSelectedAppointment(appointment); setActiveMenu(null); }}
                                className="w-full flex items-center gap-3 px-4 py-4 text-left text-[10px] text-luxuryText font-bold uppercase tracking-widest hover:bg-gold/5 hover:text-gold-dark rounded-[14px] transition-all"
                              >
                                <Eye size={14} className="text-black" /> Full Profile
                              </button>

                              <div className="h-[1px] bg-white/5 my-1"></div>

                              {appointment.status === 'pending' && (
                                <button
                                  onClick={() => updateStatus(appointment.id, 'confirmed', appointment)}
                                  className="w-full flex items-center gap-3 px-4 py-3 text-left text-xs text-green-500 font-bold uppercase hover:bg-green-500/10 rounded-[10px] transition-all"
                                >
                                  <CheckCircle2 size={14} /> Confirm
                                </button>
                              )}

                              {['pending', 'confirmed', 'rescheduled'].includes(appointment.status || 'pending') && (
                                <>
                                  <button
                                    onClick={() => { setRescheduleAppointment(appointment); setActiveMenu(null); }}
                                    className="w-full flex items-center gap-3 px-4 py-3 text-left text-xs text-orange-500 font-bold uppercase hover:bg-orange-500/10 rounded-[10px] transition-all"
                                  >
                                    <CalendarClock size={14} /> Reschedule
                                  </button>
                                  <button
                                    onClick={() => updateStatus(appointment.id, 'completed', appointment)}
                                    className="w-full flex items-center gap-3 px-4 py-3 text-left text-xs text-blue-500 font-bold uppercase hover:bg-blue-500/10 rounded-[10px] transition-all"
                                  >
                                    <CheckCircle2 size={14} /> Mark Completed
                                  </button>
                                  <button
                                    onClick={() => updateStatus(appointment.id, 'noshow', appointment)}
                                    className="w-full flex items-center gap-3 px-4 py-3 text-left text-xs text-gray-500 font-bold uppercase hover:bg-white/5 rounded-[10px] transition-all"
                                  >
                                    <UserMinus size={14} /> No Show
                                  </button>
                                </>
                              )}

                              {appointment.status !== 'cancelled' && (
                                <button
                                  onClick={() => updateStatus(appointment.id, 'cancelled', appointment)}
                                  className="w-full flex items-center gap-3 px-4 py-3 text-left text-xs text-red-500/70 font-bold uppercase hover:bg-red-500/10 rounded-[10px] transition-all"
                                >
                                  <XCircle size={14} /> Cancel Visit
                                </button>
                              )}

                              <div className="h-[1px] bg-white/5 my-1"></div>
                              <button
                                onClick={() => handleDelete(appointment.id, appointment.status)}
                                className="w-full flex items-center gap-3 px-4 py-4 text-left text-[10px] text-rose-500 font-bold uppercase tracking-widest hover:bg-rose-50 rounded-[14px] transition-all"
                              >
                                <Trash2 size={14} /> Remove Record
                              </button>
                            </motion.div>
                          </AnimatePresence>
                        </div>,
                        document.body
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          {filteredAppointments.length === 0 && (
            <div className="p-20 text-center text-gray-600 uppercase tracking-widest font-black text-sm">
              No matching records found in logs
            </div>
          )}
        </div>
      </div >

      {/* View Modal */}
      < AnimatePresence >
        {selectedAppointment && (
          <div
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
            onClick={() => setSelectedAppointment(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-[32px] border border-gold/10 max-w-lg w-full max-h-[85vh] flex flex-col overflow-hidden shadow-luxury"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Fixed Header */}
              <div className="p-8 border-b border-gold/10 bg-gold/[0.02] flex justify-between items-center shrink-0">
                <h2 className="text-2xl font-playfair font-black text-luxuryText tracking-tight">Client Focus</h2>
                <button
                  onClick={() => setSelectedAppointment(null)}
                  className="p-3 text-black hover:text-luxuryTextSecondary transition-colors bg-white rounded-full shadow-sm"
                >
                  <XCircle size={24} />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
                <div className="flex items-center gap-8">
                  <div className="w-24 h-24 bg-gold-gradient text-black rounded-[30px] flex items-center justify-center text-4xl font-playfair font-black shadow-goldGlow">
                    {selectedAppointment.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-3xl font-playfair font-black text-elegant-blue tracking-tight italic">{selectedAppointment.name}</h3>
                    <span className={`inline-block mt-2 px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border shadow-sm ${STATUS_CONFIG[selectedAppointment.status || 'pending'].color}`}>
                      {STATUS_CONFIG[selectedAppointment.status || 'pending'].label}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                  <div className="p-6 bg-gold/[0.03] rounded-[24px] border border-gold/5 shadow-sm">
                    <label className="text-[9px] font-black text-gold-dark uppercase tracking-[0.3em] block mb-2">Communication</label>
                    <p className="text-southeast-red font-bold text-sm tracking-[0.05em]">{selectedAppointment.phone}</p>
                  </div>
                  <div className="p-6 bg-gold/[0.03] rounded-[24px] border border-gold/5 shadow-sm">
                    <label className="text-[9px] font-black text-gold-dark uppercase tracking-[0.3em] block mb-2">Reservation Date</label>
                    <p className="text-luxuryText font-bold text-sm tracking-tight">{selectedAppointment.date}</p>
                  </div>
                  <div className="p-6 bg-gold/[0.03] rounded-[24px] border border-gold/5 shadow-sm">
                    <label className="text-[9px] font-black text-gold-dark uppercase tracking-[0.3em] block mb-2">Assigned Artist</label>
                    <p className="text-luxuryText font-bold text-sm tracking-tight">{selectedAppointment.artist || 'Not Specified'}</p>
                  </div>
                </div>

                <div className="p-8 bg-gold/[0.02] rounded-[24px] border border-gold/10 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity">
                    <Clock size={100} />
                  </div>
                  <label className="text-[9px] font-black text-gold-dark uppercase tracking-[0.3em] block mb-6">Service Requested</label>
                  <div className="flex justify-between items-end relative z-10">
                    <div>
                      <h4 className="text-2xl font-playfair font-black text-luxuryText tracking-tight uppercase italic">{selectedAppointment.service}</h4>
                      <p className="text-[10px] text-gold-soft font-bold uppercase tracking-[0.2em] mt-2">Reserved for {selectedAppointment.time}</p>
                    </div>
                    <span className="text-[10px] font-black text-gold-dark bg-white border border-gold/10 shadow-sm px-4 py-2 rounded-[14px] uppercase tracking-widest">
                      {getServiceDuration(selectedAppointment.service)} MINS
                    </span>
                  </div>
                </div>

                {selectedAppointment.message && (
                  <div className="space-y-4">
                    <label className="text-[9px] font-black text-gold-dark uppercase tracking-[0.3em] flex items-center gap-2">
                      Personalized Note
                    </label>
                    <div className="relative">
                      <div className="absolute left-0 top-0 w-1 h-full bg-gold-gradient rounded-full opacity-30"></div>
                      <p className="text-luxuryTextSecondary text-sm bg-gold/[0.01] p-8 rounded-r-[24px] leading-relaxed italic font-medium">
                        "{selectedAppointment.message}"
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Fixed Footer */}
              <div className="p-8 bg-gold/[0.02] border-t border-gold/10 flex gap-6 shrink-0">
                <a
                  href={`tel:${selectedAppointment.phone}`}
                  className="flex-1 py-5 bg-white border border-gold/10 text-gold-dark font-black uppercase text-[10px] tracking-[0.3em] rounded-[18px] hover:bg-gold-gradient hover:text-white transition-all text-center shadow-sm"
                >
                  Initiate Call
                </a>
                <button
                  onClick={() => setSelectedAppointment(null)}
                  className="flex-1 py-5 bg-gold-gradient text-white font-black uppercase text-[10px] tracking-[0.3em] rounded-[18px] hover:shadow-goldGlow transition-all shadow-luxury"
                >
                  Dismiss Focus
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence >

      <AdminRescheduleModal
        appointment={rescheduleAppointment}
        isOpen={!!rescheduleAppointment}
        onClose={() => setRescheduleAppointment(null)}
        onRefresh={fetchAppointments}
      />
    </div >
  );
};

export default AdminAppointments;