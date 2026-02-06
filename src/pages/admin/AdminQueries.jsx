import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trash2, Eye, Search, Phone, Mail, MessageCircle, XCircle } from 'lucide-react';
import { supabase } from '@/lib/customSupabaseClient';
import { useToast } from '@/components/ui/use-toast';

const AdminQueries = () => {
  const { toast } = useToast();
  const [queries, setQueries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedQuery, setSelectedQuery] = useState(null);

  useEffect(() => {
    fetchQueries();
  }, []);

  const fetchQueries = async () => {
    try {
      const { data, error } = await supabase
        .from('contact_queries')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setQueries(data || []);
    } catch (error) {
      console.error('Error:', error);
      toast({
        title: 'Error',
        description: 'Failed to fetch queries',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this query?')) return;

    try {
      const { error } = await supabase
        .from('contact_queries')
        .delete()
        .eq('id', id);

      if (error) throw error;

      toast({
        title: 'Success',
        description: 'Query deleted successfully'
      });

      fetchQueries();
    } catch (error) {
      console.error('Error:', error);
      toast({
        title: 'Error',
        description: 'Failed to delete query',
        variant: 'destructive'
      });
    }
  };

  const filteredQueries = queries.filter(
    (query) =>
      query.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      query.phone?.includes(searchTerm) ||
      query.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      query.service?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      query.message?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96 gap-6">
        <div className="w-16 h-16 rounded-full border-2 border-gold/10 border-t-gold animate-spin"></div>
        <p className="text-gold-dark text-[10px] uppercase tracking-[0.4em] font-bold">Retrieving Insights...</p>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
        <div>
          <h1 className="text-6xl font-playfair font-black text-luxuryText tracking-tighter italic">Inquiries</h1>
          <div className="flex items-center gap-4 mt-3">
            <div className="h-px w-12 bg-gold-gradient"></div>
            <p className="text-gold-dark text-[10px] font-black uppercase tracking-[0.4em]">Direct Communication Logs</p>
          </div>
        </div>
        <div className="relative w-full md:w-auto group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-dark opacity-30 group-focus-within:opacity-100 transition-opacity" size={17} />
          <input
            type="text"
            placeholder="Search inquiries..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-80 pl-12 pr-6 py-5 bg-white border border-gold/10 rounded-[22px] text-luxuryText placeholder-gold-dark/30 focus:outline-none focus:border-gold/40 focus:shadow-luxury transition-all text-sm font-poppins shadow-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredQueries.map((query, index) => (
          <motion.div
            key={query.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white border border-gold/10 rounded-[40px] p-10 hover:border-gold/30 hover:shadow-luxury transition-all duration-500 group flex flex-col h-full relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold-gradient opacity-[0.01] rounded-bl-full group-hover:opacity-[0.03]"></div>
            <div className="flex justify-between items-start mb-8 relative z-10">
              <div>
                <h3 className="text-2xl font-playfair font-black text-elegant-blue tracking-tight italic leading-tight">{query.name}</h3>
                <span className="text-[10px] font-black text-gold-dark uppercase tracking-[0.25em] bg-gold/[0.03] px-3 py-1 rounded-full border border-gold/10">{query.service}</span>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setSelectedQuery(query)}
                  className="p-4 bg-white text-gold-dark hover:bg-gold-gradient hover:text-white rounded-[18px] border border-gold/10 transition-all duration-300 shadow-sm hover:shadow-goldGlow"
                >
                  <Eye size={16} />
                </button>
                <button
                  onClick={() => handleDelete(query.id)}
                  className="p-4 bg-white text-rose-400 hover:bg-rose-500 hover:text-white rounded-[18px] border border-gold/10 transition-all duration-300 shadow-sm"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>

            <div className="space-y-6 mb-10 flex-1 relative z-10">
              <div className="flex items-center gap-4 text-sm text-luxuryTextSecondary font-bold group-hover:text-luxuryText transition-colors">
                <div className="w-10 h-10 rounded-[14px] bg-gold/[0.05] flex items-center justify-center text-southeast-red">
                  <Phone size={16} />
                </div>
                <span className="text-southeast-red font-bold tracking-[0.05em]">{query.phone}</span>
              </div>
              {query.email && (
                <div className="flex items-center gap-4 text-sm text-luxuryTextSecondary font-bold group-hover:text-luxuryText transition-colors">
                  <div className="w-10 h-10 rounded-[14px] bg-gold/[0.05] flex items-center justify-center text-gold-dark">
                    <Mail size={16} />
                  </div>
                  <span className="truncate">{query.email}</span>
                </div>
              )}
              <div className="relative pt-2">
                <div className="absolute left-0 top-0 w-1 h-full bg-gold-gradient rounded-full opacity-30"></div>
                <div className="pl-6 italic text-sm text-luxuryTextSecondary font-medium leading-relaxed line-clamp-3">
                  "{query.message}"
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-gold/5 flex justify-between items-center relative z-10">
              <div className="flex items-center gap-2 text-[10px] text-gold-dark font-black uppercase tracking-[0.2em] opacity-40">
                <MessageCircle size={14} />
                Communication log
              </div>
              <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border shadow-sm ${query.status === 'new' ? 'bg-sky-50 text-sky-600 border-sky-100' : 'bg-stone-50 text-stone-500 border-stone-200'}`}>
                {query.status || 'New'}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredQueries.length === 0 && (
        <div className="text-center py-20 text-gray-500 bg-white/5 border border-white/10 rounded-[14px]">
          No queries found matching your search.
        </div>
      )}

      {/* View Modal */}
      {selectedQuery && (
        <div
          className="fixed inset-0 bg-offwhite/90 backdrop-blur-md z-[100] flex items-center justify-center p-4"
          onClick={() => setSelectedQuery(null)}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-[32px] border border-gold/10 max-w-md w-full overflow-hidden shadow-luxury"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-8 border-b border-gold/10 bg-gold/[0.02] flex justify-between items-center">
              <h2 className="text-xl font-playfair font-black text-luxuryText tracking-tight italic">Inquiry Focus</h2>
              <button
                onClick={() => setSelectedQuery(null)}
                className="p-2 text-gold-soft hover:text-gold-dark transition-colors"
              >
                <XCircle size={24} />
              </button>
            </div>

            <div className="p-8 space-y-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
              <div>
                <label className="text-[9px] font-black text-gold-dark uppercase tracking-[0.3em] block mb-2">Exquisite Name</label>
                <p className="text-elegant-blue font-playfair font-black text-2xl tracking-tight italic">{selectedQuery.name}</p>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-4 bg-gold/[0.03] rounded-[20px] border border-gold/5">
                  <label className="text-[9px] font-black text-gold-dark uppercase tracking-[0.3em] block mb-2">Communication</label>
                  <p className="text-southeast-red font-bold text-sm tracking-[0.05em]">{selectedQuery.phone}</p>
                </div>
                <div className="p-4 bg-gold/[0.03] rounded-[20px] border border-gold/5">
                  <label className="text-[9px] font-black text-gold-dark uppercase tracking-[0.3em] block mb-2">Service Aspirations</label>
                  <p className="text-luxuryText font-bold text-sm">{selectedQuery.service}</p>
                </div>
              </div>

              {selectedQuery.email && (
                <div className="pt-6 border-t border-gold/10">
                  <label className="text-[9px] font-black text-gold-dark uppercase tracking-[0.3em] block mb-2">Digital Address</label>
                  <p className="text-luxuryText font-bold">{selectedQuery.email}</p>
                </div>
              )}

              <div className="pt-6 border-t border-gold/10">
                <label className="text-[9px] font-black text-gold-dark uppercase tracking-[0.3em] block mb-4">Personal Message</label>
                <div className="bg-gold/[0.02] p-6 rounded-[24px] border border-gold/10 text-luxuryTextSecondary text-sm leading-relaxed whitespace-pre-wrap italic font-medium">
                  "{selectedQuery.message}"
                </div>
              </div>
            </div>

            <div className="p-8 bg-gold/[0.02] border-t border-gold/10 flex justify-end gap-3">
              <a href={`tel:${selectedQuery.phone}`} className="flex-1 py-4 bg-white border border-gold/10 text-gold-dark font-black uppercase text-[10px] tracking-[0.3em] rounded-[16px] hover:bg-gold-gradient hover:text-white transition-all text-center">
                Initiate Call
              </a>
              <button
                onClick={() => setSelectedQuery(null)}
                className="flex-1 py-4 bg-gold-gradient text-white font-black uppercase text-[10px] tracking-[0.3em] rounded-[16px] hover:shadow-goldGlow transition-all"
              >
                Dismiss Profile
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AdminQueries;