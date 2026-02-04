import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingButtons from './FloatingButtons';
import { Toaster } from './ui/toaster';

const Layout = () => {
  return (
    <div className="min-h-screen bg-offwhite">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <FloatingButtons />
      <Toaster />
    </div>
  );
};

export default Layout;