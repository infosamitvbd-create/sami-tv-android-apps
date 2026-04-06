import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, X } from 'lucide-react';
import { MOCK_CONTENT } from '../constants';
import { VideoPlayer } from './VideoPlayer';
import { ContentItem } from '../types';

interface HeroProps {
  featuredOverride?: ContentItem;
}

export function Hero({ featuredOverride }: HeroProps) {
  const featured = featuredOverride || MOCK_CONTENT[0];
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="relative w-full aspect-video overflow-hidden bg-black">
      {!isPlaying ? (
        <div 
          className="relative w-full h-full cursor-pointer group"
          onClick={() => setIsPlaying(true)}
        >
          <img
            src={featured.thumbnail}
            alt={featured.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-2xl shadow-black/40 group-hover:scale-110 transition-transform">
              <Play className="w-8 h-8 text-red-600 fill-current ml-1" />
            </div>
          </div>
          
          {featured.isLive && (
            <div className="absolute top-4 left-4 px-3 py-1 bg-red-600 text-white text-[10px] font-bold rounded-full flex items-center shadow-lg shadow-red-600/40 animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-white mr-2" />
              LIVE
            </div>
          )}
        </div>
      ) : (
        <div className="absolute inset-0 bg-black">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setIsPlaying(false);
            }}
            className="absolute top-2 right-2 z-10 p-1.5 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          {featured.streamUrl ? (
            <VideoPlayer url={featured.streamUrl} poster={featured.thumbnail} />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <p className="text-white">Stream Loading...</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
