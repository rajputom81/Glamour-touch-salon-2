import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Eye, EyeOff, UserPlus, Shield } from 'lucide-react';
import { supabase } from '@/lib/customSupabaseClient';
import { useToast } from '@/components/ui/use-toast';

const AdminUsers = () => {
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validatePassword = (password) => {
    const minLength = password.length >= 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[!@#$%^&*]/.test(password);

    return minLength && hasUppercase && hasNumber && hasSpecial;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.username || !formData.password || !formData.confirmPassword) {
      toast({
        title: 'Error',
        description: 'Please fill in all fields',
        variant: 'destructive'
      });
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast({
        title: 'Error',
        description: 'Passwords do not match',
        variant: 'destructive'
      });
      return;
    }

    if (!validatePassword(formData.password)) {
      toast({
        title: 'Error',
        description: 'Password must be at least 8 characters with uppercase, number, and special character',
        variant: 'destructive'
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Check if username exists
      const { data: existingUser } = await supabase
        .from('admin_users')
        .select('username')
        .eq('username', formData.username)
        .single();

      if (existingUser) {
        toast({
          title: 'Error',
          description: 'Username already exists',
          variant: 'destructive'
        });
        setIsSubmitting(false);
        return;
      }

      // Hash password (in production, use proper hashing)
      const passwordHash = btoa(formData.password); // Simple encoding for demo

      const { error } = await supabase
        .from('admin_users')
        .insert([{ username: formData.username, password_hash: passwordHash }]);

      if (error) throw error;

      toast({
        title: 'Success!',
        description: 'New admin user created successfully'
      });

      setFormData({ username: '', password: '', confirmPassword: '' });
    } catch (error) {
      console.error('Error:', error);
      toast({
        title: 'Error',
        description: 'Failed to create user. Please try again.',
        variant: 'destructive'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-6xl font-playfair font-black text-luxuryText tracking-tighter italic">Authority</h1>
        <div className="flex items-center gap-4 mt-3">
          <div className="h-px w-12 bg-gold-gradient"></div>
          <p className="text-gold-dark text-[10px] font-black uppercase tracking-[0.4em]">Administrative Identity Management</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white border border-gold/10 rounded-[44px] p-12 md:p-16 shadow-luxury relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold-gradient opacity-[0.01] rounded-bl-full group-hover:opacity-[0.02] transition-opacity"></div>
          <div className="flex items-center gap-6 mb-12 pb-12 border-b border-gold/10 relative z-10">
            <div className="w-16 h-16 rounded-[24px] bg-gold-gradient text-white flex items-center justify-center shadow-goldGlow ring-4 ring-gold/5">
              <UserPlus size={28} />
            </div>
            <div>
              <h2 className="text-3xl font-playfair font-black text-luxuryText tracking-tight italic">Grant New Access</h2>
              <p className="text-gold-dark text-[10px] font-black uppercase tracking-[0.3em] mt-1.5 opacity-60">Architect System Permissions</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <label className="text-[10px] font-black text-gold-dark uppercase tracking-[0.3em] ml-1">Identity Username</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Assign unique identity..."
                className="w-full px-8 py-5 bg-offwhite border border-gold/10 rounded-[22px] text-luxuryText placeholder-gold-dark/30 focus:outline-none focus:border-gold/40 focus:shadow-luxury transition-all font-poppins text-sm shadow-inner"
              />
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-black text-gold-dark uppercase tracking-[0.3em] ml-1">Vault Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Secure with elegance..."
                  className="w-full px-8 py-5 bg-offwhite border border-gold/10 rounded-[22px] text-luxuryText placeholder-gold-dark/30 focus:outline-none focus:border-gold/40 focus:shadow-luxury transition-all font-poppins text-sm pr-16 shadow-inner"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-gold-dark opacity-40 hover:opacity-100 transition-opacity"
                >
                  {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
                </button>
              </div>
              <div className="flex items-start gap-4 mt-6 p-6 bg-gold/[0.04] border border-gold/10 rounded-[24px] shadow-sm">
                <Shield size={16} className="shrink-0 mt-0.5 text-gold-dark opacity-60" />
                <p className="text-[10px] text-luxuryText font-black uppercase tracking-widest leading-relaxed">Safety Protocol: 8+ chars with uppercase, numeric & special glyphs.</p>
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-black text-gold-dark uppercase tracking-[0.3em] ml-1">Verify Credential</label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm security key..."
                  className="w-full px-8 py-5 bg-offwhite border border-gold/10 rounded-[22px] text-luxuryText placeholder-gold-dark/30 focus:outline-none focus:border-gold/40 focus:shadow-luxury transition-all font-poppins text-sm pr-16 shadow-inner"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-gold-dark opacity-40 hover:opacity-100 transition-opacity"
                >
                  {showConfirmPassword ? <EyeOff size={22} /> : <Eye size={22} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-6 bg-gold-gradient text-white font-black uppercase tracking-[0.4em] text-[11px] rounded-[24px] hover:shadow-goldGlow hover:-translate-y-1 transition-all duration-500 shadow-luxury mt-10 disabled:opacity-50 disabled:translate-y-0 disabled:shadow-none relative group/btn overflow-hidden"
            >
              <span className="relative z-10">{isSubmitting ? 'Architecting Access...' : 'Finalize Admin Identity'}</span>
              <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-500"></div>
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminUsers;