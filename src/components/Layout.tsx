import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation } from 'react-router-dom';
import { Menu, ArrowLeft } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { APP_LOGO } from '../constants';

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const getTitle = () => {
    switch (location.pathname) {
      case '/': return 'Home';
      case '/live': return 'Live TV';
      case '/search': return 'Search';
      case '/settings': return 'Admin Panel';
      default: return 'Sami TV';
    }
  };

  const isSubPage = location.pathname !== '/';

  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-10">
      <header className="fixed top-0 left-0 right-0 z-50 glass-header text-white h-16 flex items-center px-4 shadow-lg">
        <button 
          onClick={() => isSubPage ? window.history.back() : setIsSidebarOpen(true)}
          className="p-2 -ml-2 hover:bg-white/10 rounded-full transition-colors"
        >
          {isSubPage ? <ArrowLeft className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
        <div className="flex items-center space-x-3 ml-4">
          <img src={APP_LOGO} alt="Sami TV" className="h-8 object-contain" referrerPolicy="no-referrer" />
          <h1 className="text-xl font-bold tracking-tight">{getTitle()}</h1>
        </div>
      </header>

      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="pt-16">
        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="max-w-md mx-auto bg-white min-h-[calc(100vh-3.5rem)] shadow-sm"
          >
            {children}
          </motion.main>
        </AnimatePresence>
      </div>
    </div>
  );
}
