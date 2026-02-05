import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowLeft, Lock, User } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/components/ui/use-toast';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.username || !formData.password) {
      toast({
        title: 'Error',
        description: 'Please fill in all fields',
        variant: 'destructive'
      });
      return;
    }

    const success = await login(formData.username, formData.password);

    if (success) {
      toast({
        title: 'Success!',
        description: 'Logged in successfully'
      });
      navigate('/admin/appointments');
    } else {
      toast({
        title: 'Error',
        description: 'Invalid username or password',
        variant: 'destructive'
      });
    }
  };

  return (
    <>
      <Helmet>
        <title>Admin Login - Glamour Touch Salon & Academy</title>
        <meta name="description" content="Admin login portal for Glamour Touch Salon & Academy management system." />
      </Helmet>
      <div className="min-h-screen flex items-center justify-center px-4 bg-offwhite relative overflow-hidden">
        {/* Abstract Background Elements */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{
            backgroundImage: 'url(https://media.istockphoto.com/id/1856117770/photo/modern-beauty-salon.jpg?s=612x612&w=0&k=20&c=dVZtsePk2pgbqDXwVkMm-yIw5imnZ2rnkAruR7zf8EA=)',
          }}
        ></div>
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-gold/5 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-gold/5 rounded-full blur-[100px]"></div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md relative z-10"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-luxuryTextSecondary hover:text-gold-dark mb-8 transition-colors group px-4 py-2"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-poppins font-medium uppercase tracking-widest text-xs">Back to Home</span>
          </Link>

          <div className="glassmorphism rounded-luxury p-8 md:p-12 border border-gold/10 shadow-luxury">
            <div className="text-center mb-10">
              <div className="w-16 h-16 bg-gold-gradient text-black flex items-center justify-center font-playfair font-bold text-3xl rounded-premium mx-auto mb-6 shadow-luxury">
                G
              </div>
              <h1 className="text-2xl font-playfair font-bold text-luxuryText tracking-tight mb-2 uppercase">Glamour Touch</h1>
              <span className="text-[10px] font-poppins font-bold text-gold-dark uppercase tracking-[0.4em]">
                Admin Portal
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-luxuryTextSecondary uppercase tracking-[0.2em] ml-1">Username</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-dark/50" size={18} />
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Enter username"
                    className="w-full pl-12 pr-4 py-4 bg-white/50 border border-gold/10 rounded-premium text-luxuryText placeholder-luxuryTextSecondary/30 focus:outline-none focus:border-gold/50 transition-all font-poppins"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-luxuryTextSecondary uppercase tracking-[0.2em] ml-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-dark/50" size={18} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter password"
                    className="w-full pl-12 pr-12 py-4 bg-white/50 border border-gold/10 rounded-premium text-luxuryText placeholder-luxuryTextSecondary/30 focus:outline-none focus:border-gold/50 transition-all font-poppins"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gold-dark/50 hover:text-gold-dark transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="luxury-button w-full py-5 text-sm mt-4"
              >
                Enter Portal
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default LoginPage;