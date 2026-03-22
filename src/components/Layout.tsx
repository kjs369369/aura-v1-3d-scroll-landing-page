import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import AIChatbot from './AIChatbot';

export default function Layout() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <AIChatbot />
    </div>
  );
}
