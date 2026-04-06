import React, { useState, useEffect } from 'react';
import { Search as SearchIcon, X, Newspaper } from 'lucide-react';
import { ContentCard } from '../components/ContentCard';
import { MOCK_CONTENT } from '../constants';
import { db, onSnapshot, collection, query as fsQuery, orderBy, handleFirestoreError, OperationType } from '../firebase';
import { ContentItem } from '../types';

export function SearchPage() {
  const [query, setQuery] = useState('');
  const [content, setContent] = useState<ContentItem[]>([]);

  useEffect(() => {
    const q = fsQuery(collection(db, 'content'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ContentItem));
      setContent(items.length > 0 ? items : MOCK_CONTENT);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'content');
      setContent(MOCK_CONTENT);
    });

    return () => unsubscribe();
  }, []);

  const newsItems = content.filter(item => item.category === 'news');

  const results = query 
    ? newsItems.filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="p-6 space-y-8">
      <div className="relative">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search Sami TV News..."
          className="w-full bg-white border border-gray-100 rounded-2xl py-4 pl-12 pr-12 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600/20 shadow-sm transition-all"
          autoFocus
        />
        {query && (
          <button 
            onClick={() => setQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-4 h-4 text-gray-400" />
          </button>
        )}
      </div>

      <div className="space-y-6">
        {query ? (
          <>
            <div className="flex items-center justify-between">
              <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">
                {results.length} Results for "{query}"
              </h2>
            </div>
            <div className="flex flex-col space-y-2">
              {results.map((item) => (
                <ContentCard key={item.id} item={item} variant="list" />
              ))}
            </div>
            {results.length === 0 && (
              <div className="text-center py-20 space-y-4">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto">
                  <Newspaper className="w-8 h-8 text-gray-200" />
                </div>
                <p className="text-gray-400 text-sm font-medium">No news found for your search.</p>
              </div>
            )}
          </>
        ) : (
          <div className="space-y-6">
            <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Trending News</h2>
            <div className="flex flex-wrap gap-2">
              {['Sami TV', 'Latest Updates', 'Bangladesh', 'Global News'].map((tag) => (
                <button 
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="px-5 py-2.5 bg-white border border-gray-100 rounded-full text-xs font-bold text-gray-600 hover:bg-red-600 hover:text-white hover:border-red-600 transition-all shadow-sm"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
