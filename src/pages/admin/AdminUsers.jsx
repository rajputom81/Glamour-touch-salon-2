import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, UserPlus, Shield, Edit3, Trash2, X, Check, Key } from 'lucide-react';
import { supabase } from '@/lib/customSupabaseClient';
import { useToast } from '@/components/ui/use-toast';

const AdminUsers = () => {
  const { toast } = useToast();
  const [users, setUsers] = useState([]);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    id: null,
    username: '',
    password: '',
    confirmPassword: ''
  });

  const fetchUsers = async () => {
    try {
      const { data, error } = await supabase
        .from('admin_users')
        .select('id, username, created_at')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setUsers(data || []);
    } catch (error) {
      console.error('Error fetching users:', error);
      toast({
        title: 'Error',
        description: 'Failed to synchronize identity vault',
        variant: 'destructive'
      });
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validatePassword = (password) => {
    if (!password) return true; // Optional on edit if not changed
    const minLength = password.length >= 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[!@#$%^&*]/.test(password);

    return minLength && hasUppercase && hasNumber && hasSpecial;
  };

  const resetForm = () => {
    setFormData({ id: null, username: '', password: '', confirmPassword: '' });
    setIsEditing(false);
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const handleEdit = (user) => {
    setFormData({
      id: user.id,
      username: user.username,
      password: '',
      confirmPassword: ''
    });
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id, username) => {
    if (username === 'superadmin') {
      toast({
        title: 'Action Denied',
        description: 'Root authority cannot be revoked',
        variant: 'destructive'
      });
      return;
    }

    if (!window.confirm(`Are you certain you wish to revoke access for ${username}?`)) return;

    try {
      const { error } = await supabase.from('admin_users').delete().eq('id', id);
      if (error) throw error;

      toast({
        title: 'Access Revoked',
        description: `Identity ${username} has been permanently removed`
      });
      fetchUsers();
    } catch (error) {
      console.error('Error:', error);
      toast({
        title: 'Error',
        description: 'Failed to revoke credentials',
        variant: 'destructive'
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Finalizing Identity:', { isEditing, username: formData.username });

    if (!formData.username) {
      toast({ title: 'Conflict', description: 'Identity username is required', variant: 'destructive' });
      return;
    }

    if (!isEditing && (!formData.password || !formData.confirmPassword)) {
      toast({ title: 'Incomplete', description: 'Vault password must be established', variant: 'destructive' });
      return;
    }

    if (formData.password && formData.password !== formData.confirmPassword) {
      toast({ title: 'Mismatch', description: 'Vault keys do not match', variant: 'destructive' });
      return;
    }

    if (formData.password && !validatePassword(formData.password)) {
      toast({
        title: 'Security Protocol Error',
        description: 'Password must be 8+ chars with uppercase, numeric & special elements.',
        variant: 'destructive'
      });
      return;
    }

    setIsSubmitting(true);

    try {
      console.log('Checking identity availability...');
      const { data: existingUser, error: checkError } = await supabase
        .from('admin_users')
        .select('id, username')
        .eq('username', formData.username)
        .maybeSingle();

      if (checkError) {
        console.error('Lookup Error:', checkError);
        throw new Error(`Identity check failed: ${checkError.message}`);
      }

      if (existingUser && (!isEditing || existingUser.id !== formData.id)) {
        toast({ title: 'Conflict', description: 'This identity already exists in the archive', variant: 'destructive' });
        setIsSubmitting(false);
        return;
      }

      const payload = { username: formData.username };
      if (formData.password) {
        payload.password_hash = btoa(formData.password);
      }

      console.log('Executing vault modification...', isEditing ? 'UPDATE' : 'INSERT');

      const { error: submitError } = isEditing
        ? await supabase.from('admin_users').update(payload).eq('id', formData.id)
        : await supabase.from('admin_users').insert([payload]);

      if (submitError) {
        console.error('Vault Error:', submitError);
        throw new Error(`Vault transaction failed: ${submitError.message}`);
      }

      toast({
        title: isEditing ? 'Identity Finalized' : 'Access Granted',
        description: `Credentials for ${formData.username} have been secured in the vault.`
      });

      resetForm();
      await fetchUsers();
    } catch (error) {
      console.error('Finalization Failure:', error);
      toast({
        title: 'Authority Error',
        description: error.message || 'The system could not finalize this identity. Please check your connection.',
        variant: 'destructive'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-16 pb-20">
      <Helmet>
        <title>Identity Management - Glamour Touch</title>
      </Helmet>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-6xl font-playfair font-black text-luxuryText tracking-tighter italic">Authority</h1>
          <div className="flex items-center gap-4 mt-3">
            <div className="h-px w-12 bg-gold-gradient"></div>
            <p className="text-gold-dark text-[10px] font-black uppercase tracking-[0.4em]">Identity Vault Management</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Form Section */}
        <div className="lg:col-span-5 order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white border border-gold/10 rounded-[44px] p-8 md:p-12 shadow-luxury relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold-gradient opacity-[0.01] rounded-bl-full pointer-events-none"></div>

            <div className="flex items-center justify-between mb-12 pb-8 border-b border-gold/10 relative z-10">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-[20px] bg-gold-gradient text-black flex items-center justify-center shadow-goldGlow ring-4 ring-gold/5">
                  {isEditing ? <Key size={24} /> : <UserPlus size={24} />}
                </div>
                <div>
                  <h2 className="text-2xl font-playfair font-black text-luxuryText tracking-tight italic">
                    {isEditing ? 'Modify Access' : 'Grant New Access'}
                  </h2>
                  <p className="text-gold-dark text-[10px] font-black uppercase tracking-[0.3em] mt-1 opacity-60">
                    {isEditing ? 'Editing Existing Identity' : 'Architect System Permissions'}
                  </p>
                </div>
              </div>
              {isEditing && (
                <button
                  onClick={resetForm}
                  className="p-2 hover:bg-offwhite rounded-full transition-colors text-luxuryTextSecondary"
                >
                  <X size={20} />
                </button>
              )}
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
                <label className="text-[10px] font-black text-gold-dark uppercase tracking-[0.3em] ml-1">
                  {isEditing ? 'New Vault Password (Optional)' : 'Vault Password'}
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder={isEditing ? 'Leave blank to keep current' : 'Secure with elegance...'}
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
              </div>

              <AnimatePresence>
                {formData.password && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-6 overflow-hidden"
                  >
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

                    <div className="flex items-start gap-4 p-6 bg-gold/[0.04] border border-gold/10 rounded-[24px]">
                      <Shield size={16} className="shrink-0 mt-0.5 text-gold-dark opacity-60" />
                      <p className="text-[10px] text-luxuryText font-black uppercase tracking-widest leading-relaxed">
                        Security Protocol Required: 8+ chars with uppercase, numeric & special glyphs.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-6 bg-gold-gradient text-black font-black uppercase tracking-[0.4em] text-[11px] rounded-[24px] hover:shadow-goldGlow hover:-translate-y-1 transition-all duration-500 shadow-luxury mt-6 disabled:opacity-50 disabled:translate-y-0 disabled:shadow-none relative group/btn overflow-hidden"
              >
                <span className="relative z-10">
                  {isSubmitting
                    ? 'Architecting Access...'
                    : isEditing
                      ? 'Confirm Identity Update'
                      : 'Finalize Admin Identity'
                  }
                </span>
                <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-500"></div>
              </button>
            </form>
          </motion.div>
        </div>

        {/* User List Section */}
        <div className="lg:col-span-7 order-1 lg:order-2">
          <div className="space-y-6">
            <div className="flex items-center justify-between px-4">
              <h3 className="text-xl font-playfair font-black text-luxuryText italic tracking-tight underline decoration-gold/30 underline-offset-8">Active Vault Credentials</h3>
              <span className="text-[10px] font-black text-gold-dark uppercase tracking-widest bg-gold/5 px-4 py-2 rounded-full border border-gold/10">
                {users.length} Total
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <AnimatePresence mode="popLayout">
                {users.map((user) => (
                  <motion.div
                    key={user.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className={`bg-white border p-6 rounded-[32px] flex items-center justify-between transition-all duration-300 hover:shadow-luxury group ${formData.id === user.id ? 'border-gold shadow-goldGlow' : 'border-gold/5'}`}
                  >
                    <div className="flex items-center gap-6">
                      <div className={`w-14 h-14 rounded-[20px] flex items-center justify-center font-playfair font-bold text-2xl transition-all ${formData.id === user.id ? 'bg-gold-gradient text-black scale-105' : 'bg-offwhite text-gold-dark opacity-60'}`}>
                        {user.username.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center gap-3">
                          <h4 className="text-lg font-playfair font-black text-luxuryText italic tracking-tight">{user.username}</h4>
                          {user.username === 'superadmin' && (
                            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-gold/10 border border-gold/20 rounded-full">
                              <Shield size={10} className="text-gold-dark" />
                              <span className="text-[8px] font-black text-gold-dark uppercase tracking-widest">Root</span>
                            </div>
                          )}
                        </div>
                        <p className="text-[10px] text-luxuryTextSecondary/40 font-poppins uppercase tracking-[0.2em] mt-1">
                          Enrolled: {new Date(user.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEdit(user)}
                        className={`p-3 rounded-full transition-all duration-300 hover:scale-110 ${formData.id === user.id ? 'bg-gold shadow-luxury text-black' : 'bg-offwhite text-luxuryTextSecondary border border-gold/5 hover:border-gold/30'}`}
                        title="Edit Identity"
                      >
                        <Edit3 size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(user.id, user.username)}
                        disabled={user.username === 'superadmin'}
                        className="p-3 bg-offwhite text-luxuryTextSecondary border border-gold/5 rounded-full hover:bg-black hover:text-white hover:border-black transition-all duration-300 hover:scale-110 disabled:opacity-20 disabled:hover:scale-100 disabled:hover:bg-offwhite disabled:hover:text-luxuryTextSecondary"
                        title="Revoke Access"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {users.length === 0 && (
                <div className="p-20 text-center bg-offwhite/50 border border-dashed border-gold/20 rounded-[44px]">
                  <p className="text-gold-dark font-playfair italic text-xl">Identity Vault Empty</p>
                  <p className="text-[10px] font-black text-luxuryTextSecondary/40 uppercase tracking-[0.3em] mt-3">Initial Credentials Required</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;