import React, { useState, useEffect } from 'react';
import { Hero } from '../components/Hero';
import { ContentCard } from '../components/ContentCard';
import { MOCK_CONTENT, APP_LOGO } from '../constants';
import { VideoPlayer } from '../components/VideoPlayer';
import { X, Newspaper } from 'lucide-react';
import { ContentItem } from '../types';
import { db, onSnapshot, collection, query, orderBy, handleFirestoreError, OperationType } from '../firebase';

export function HomePage() {
  const [selectedContent, setSelectedContent] = useState<ContentItem | null>(null);
  const [content, setContent] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'content'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ContentItem));
      // If no data in firestore, fallback to mock data
      setContent(items.length > 0 ? items : MOCK_CONTENT);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'content');
      setContent(MOCK_CONTENT);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const newsItems = content.filter(item => item.category !== 'live');

  return (
    <div className="flex flex-col">
      <Hero featuredOverride={content.find(i => i.isLive)} />
      
      <div className="bg-[#F1F3F5] px-6 py-4 flex items-center justify-between border-y border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center shadow-lg shadow-red-600/20">
            <Newspaper className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-lg font-bold text-gray-900 tracking-tight">Recent News</h2>
        </div>
        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          Latest Updates
        </div>
      </div>
      
      <div className="flex flex-col bg-white">
        {newsItems.map((item) => (
          <div key={item.id} onClick={() => setSelectedContent(item)}>
            <ContentCard item={item} variant="list" />
          </div>
        ))}
      </div>

      {/* Player Overlay */}
      {selectedContent && (
        <div className="fixed inset-0 z-[100] bg-black flex flex-col p-0">
          <header className="glass-header text-white h-16 flex items-center px-4 shrink-0">
            <button 
              onClick={() => setSelectedContent(null)}
              className="p-2 -ml-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="flex items-center space-x-3 ml-4">
              <img src={APP_LOGO} alt="Sami TV" className="h-8 object-contain" referrerPolicy="no-referrer" />
              <h1 className="text-lg font-bold tracking-tight">News View</h1>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto bg-[#F8F9FA]">
            <div className="w-full bg-black">
              {selectedContent.streamUrl ? (
                <VideoPlayer url={selectedContent.streamUrl} poster={selectedContent.thumbnail} />
              ) : (
                <div className="aspect-video relative flex items-center justify-center overflow-hidden">
                  <img src={selectedContent.thumbnail} className="w-full h-full object-cover opacity-60 scale-105 blur-[2px]" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute text-center space-y-2">
                    <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto shadow-xl shadow-red-600/40">
                      <Newspaper className="w-8 h-8 text-white" />
                    </div>
                    <p className="text-white font-bold text-sm tracking-wider uppercase">News Report</p>
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 bg-red-600 text-white text-[10px] font-bold rounded uppercase tracking-wider">News</span>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Sami TV Official</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 leading-tight">
                  {selectedContent.title}
                </h2>
              </div>
              
              <div className="flex items-center justify-between text-xs text-gray-500 border-y border-gray-100 py-3">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-gray-400 uppercase tracking-tighter">Published:</span>
                  <span className="font-medium text-gray-600">১৮ জানু ২০২৩ ০৫:৪৮ অপরাহ্ন</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span className="font-bold text-red-600">১</span>
                  <span className="font-medium text-gray-400 uppercase tracking-tighter">ভিউ</span>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Full Story</h3>
                <div className="text-base text-gray-700 leading-relaxed whitespace-pre-line font-medium">
                  {selectedContent.description}
                  {"\n\n"}
                  Subscribe, Follow, Share, Comment, like, and stay with us.
                  {"\n\n"}
                  Official website: www.samitv.com.bd
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
