import React from 'react';
import { MOCK_CONTENT, APP_LOGO } from '../constants';
import { VideoPlayer } from '../components/VideoPlayer';
import { Tv } from 'lucide-react';

export function LiveTVPage() {
  const samiTV = MOCK_CONTENT.find(i => i.id === 'sami-tv-live') || MOCK_CONTENT[0];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-600/20">
            <Tv className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Sami TV Live</h1>
        </div>
        <div className="px-3 py-1 rounded-full bg-red-600 text-white text-[10px] font-bold animate-pulse">
          LIVE
        </div>
      </div>
      
      <div className="bg-white rounded-[32px] overflow-hidden shadow-xl border border-gray-100 p-2">
        <div className="rounded-[24px] overflow-hidden bg-black aspect-video">
          {samiTV.streamUrl ? (
            <VideoPlayer url={samiTV.streamUrl} poster={samiTV.thumbnail} />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <p className="text-gray-500">Stream Unavailable</p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100 space-y-4">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 bg-gray-50 rounded-2xl p-2 flex items-center justify-center border border-gray-100">
            <img src={APP_LOGO} alt="Sami TV" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">{samiTV.title}</h2>
            <p className="text-xs text-red-600 font-bold uppercase tracking-wider">Official Live Stream</p>
          </div>
        </div>
        <p className="text-gray-600 leading-relaxed text-sm">
          {samiTV.description}
        </p>
      </div>
    </div>
  );
}
