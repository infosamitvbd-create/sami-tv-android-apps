import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Video, Newspaper, Facebook, Settings, Star, Info, Share2, LogOut, X, Tv } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';
import { APP_LOGO } from '../constants';

const MENU_ITEMS = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: Newspaper, label: 'News', path: '/' },
  { icon: Tv, label: 'Live TV', path: '/live' },
  { icon: Facebook, label: 'Facebook', path: '/facebook' },
  { icon: Settings, label: 'Settings', path: '/settings' },
  { icon: Star, label: 'Rate US', path: '/rate' },
  { icon: Info, label: 'About US', path: '/about' },
  { icon: Share2, label: 'Share this app', path: '/share' },
  { icon: LogOut, label: 'Exit', path: '/exit' },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const location = useLocation();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 bottom-0 z-[101] w-[280px] bg-[#F8F9FA] shadow-2xl overflow-y-auto"
          >
            <div className="bg-maroon p-10 flex flex-col items-center justify-center space-y-4 shadow-xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-maroon-light/20 to-transparent" />
              <div className="w-24 h-24 bg-white rounded-3xl shadow-2xl p-4 flex items-center justify-center relative z-10 border border-white/10">
                <img src={APP_LOGO} alt="Sami TV" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
              </div>
              <div className="text-center relative z-10">
                <h2 className="text-2xl font-black text-white tracking-tighter">SAMI TV</h2>
                <p className="text-[10px] font-bold text-white/60 uppercase tracking-[0.2em]">Official App</p>
              </div>
            </div>

            <div className="py-6">
              {MENU_ITEMS.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    className={cn(
                      "flex items-center space-x-4 px-8 py-4 transition-all relative group",
                      isActive 
                        ? "text-red-600 bg-red-50/50" 
                        : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                    )}
                  >
                    {isActive && (
                      <motion.div 
                        layoutId="active-nav"
                        className="absolute left-0 top-2 bottom-2 w-1.5 bg-red-600 rounded-r-full shadow-lg shadow-red-600/40"
                      />
                    )}
                    <item.icon className={cn("w-5 h-5 transition-transform group-hover:scale-110", isActive ? "text-red-600" : "text-gray-400")} />
                    <span className="font-bold text-sm tracking-tight uppercase">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
