import React from 'react';
import { Helmet } from 'react-helmet';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Calendar, MessageSquare, UserPlus, LogOut, LayoutDashboard } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/components/ui/use-toast';

const AdminDashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { toast } = useToast();

  const menuItems = [
    { icon: Calendar, label: 'Appointments', path: '/admin/appointments' },
    { icon: MessageSquare, label: 'Queries', path: '/admin/queries' },
    { icon: UserPlus, label: 'Users', path: '/admin/users' }
  ];

  const handleLogout = () => {
    logout();
    toast({
      title: 'Logged Out',
      description: 'You have been logged out successfully'
    });
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <Helmet>
        <title>Admin Dashboard - Glamour Touch Salon & Academy</title>
        <meta name="description" content="Admin dashboard for managing appointments, queries, and users at Glamour Touch Salon & Academy." />
      </Helmet>
      <div className="min-h-screen bg-offwhite flex flex-col md:flex-row font-poppins text-luxuryText">
        {/* Sidebar */}
        <aside className="w-full md:w-72 bg-offwhite-dark border-b md:border-b-0 md:border-r border-gold/10 p-6 flex flex-col relative z-50">
          <div className="mb-10 flex items-center gap-4 px-2">
            <div className="w-12 h-12 bg-white text-gold-dark rounded-[18px] flex items-center justify-center shadow-luxury border border-gold/10">
              <LayoutDashboard size={24} />
            </div>
            <div>
              <h2 className="text-xl font-playfair font-black text-luxuryText tracking-tight italic">Glamour <span className="text-gold-dark">Touch</span></h2>
              <p className="text-gold-dark text-[10px] font-black uppercase tracking-[0.3em] mt-0.5">Management</p>
            </div>
          </div>

          <nav className="space-y-2 flex-1">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-4 px-6 py-4 rounded-[20px] transition-all duration-500 group relative overflow-hidden ${isActive(item.path)
                  ? 'bg-gold-gradient text-white shadow-goldGlow'
                  : 'text-luxuryTextSecondary hover:bg-white hover:text-gold-dark hover:shadow-sm hover:border-gold/10'
                  }`}
              >
                <item.icon size={18} className={isActive(item.path) ? "text-white" : "text-gold-dark opacity-60 group-hover:opacity-100 transition-opacity"} />
                <span className="font-black text-[11px] uppercase tracking-[0.2em]">{item.label}</span>
                {isActive(item.path) && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 bg-white/10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-4 px-5 py-4 rounded-[18px] text-luxuryTextSecondary hover:bg-rose-50 hover:text-rose-500 transition-all mt-8 border border-transparent hover:border-rose-100 font-bold text-xs uppercase tracking-widest"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 md:p-14 overflow-y-auto bg-offwhite">
          <Outlet />
        </main>
      </div>
    </>
  );
};

export default AdminDashboard;