import React from 'react';
import { motion } from 'motion/react';
import { Play, Star, Calendar } from 'lucide-react';
import { ContentItem } from '../types';
import { cn } from '../lib/utils';

interface ContentCardProps {
  item: ContentItem;
  variant?: 'grid' | 'list';
}

export const ContentCard: React.FC<ContentCardProps> = ({ item, variant = 'grid' }) => {
  if (variant === 'list') {
    return (
      <motion.div
        whileTap={{ scale: 0.98 }}
        className="flex space-x-4 p-4 bg-white border-b border-gray-100 active:bg-gray-50 transition-colors news-card-shadow"
      >
        <div className="relative w-28 aspect-[4/3] rounded-2xl overflow-hidden flex-shrink-0 bg-gray-50 border border-gray-100">
          <img
            src={item.thumbnail}
            alt={item.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          {item.isLive && (
            <div className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-full bg-red-600 text-[8px] font-bold text-white flex items-center shadow-lg">
              LIVE
            </div>
          )}
        </div>
        
        <div className="flex-1 flex flex-col justify-between py-1">
          <div className="space-y-1.5">
            <div className="flex items-center space-x-2">
              <span className="text-[9px] font-bold text-red-600 uppercase tracking-widest">Sami News</span>
              <span className="w-1 h-1 rounded-full bg-gray-300" />
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Official</span>
            </div>
            <h3 className="text-sm font-bold text-gray-900 line-clamp-2 leading-snug">
              {item.title}
            </h3>
          </div>
          <div className="flex items-center text-[10px] text-gray-400 font-bold uppercase tracking-tighter">
            <Calendar className="w-3 h-3 mr-1.5 text-gray-300" />
            <span>১৮ জানু ২০২৩ ০৬:০০ অপরাহ্ন</span>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="relative group cursor-pointer"
    >
      <div className="aspect-[16/9] rounded-xl overflow-hidden bg-white/5">
        <img
          src={item.thumbnail}
          alt={item.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
            <Play className="w-6 h-6 text-white fill-current" />
          </div>
        </div>
        
        {item.isLive && (
          <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-red-600 text-[10px] font-bold text-white flex items-center">
            <span className="w-1 h-1 rounded-full bg-white animate-pulse mr-1" />
            LIVE
          </div>
        )}
      </div>
      
      <div className="mt-2 space-y-1 p-2">
        <h3 className="text-sm font-semibold text-gray-900 line-clamp-1">{item.title}</h3>
        <div className="flex items-center text-[10px] text-gray-500 space-x-2">
          {item.rating && (
            <div className="flex items-center text-yellow-600">
              <Star className="w-3 h-3 fill-current mr-0.5" />
              <span>{item.rating}</span>
            </div>
          )}
          {item.year && <span>{item.year}</span>}
          {item.duration && <span>{item.duration}</span>}
          <span className="uppercase text-blue-600 font-bold">{item.category}</span>
        </div>
      </div>
    </motion.div>
  );
}
