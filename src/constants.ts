import { ContentItem, Category } from './types';

export const APP_LOGO = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhMdCtsRz6KS_jU-kbWW2pLqeqQ9AECg1waVdL5WgnEmC74kYKt8i1tZvfNADVcyavsy3wPImMWjaTEgrY67YZP4HVEx1cxVrbqFHBtilfU99geBK31JCQnW8iI7BpsIyDGWv7GE1WbNnoUNkcn8fq0kDTBsAN_ggz0XXhZjyCTIJgrkImmXcksilg6evCJ/s320/mmmm.png";

export const CATEGORIES: Category[] = [
  { id: 'all', name: 'All', icon: 'LayoutGrid' },
  { id: 'live', name: 'Live TV', icon: 'Tv' },
  { id: 'news', name: 'News', icon: 'Newspaper' },
];

export const MOCK_CONTENT: ContentItem[] = [
  {
    id: 'sami-tv-live',
    title: 'Sami TV Live',
    thumbnail: APP_LOGO,
    category: 'live',
    description: 'Official Sami TV Live Stream. Professional satellite TV experience.',
    isLive: true,
    streamUrl: 'https://padmaonline.duckdns.org:8088/SamiTV/index.m3u8'
  },
  {
    id: '2',
    title: 'Sami TV News: Latest Updates',
    thumbnail: 'https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&q=80&w=800',
    category: 'news',
    description: 'Breaking news and in-depth analysis from Sami TV.',
    createdAt: new Date().toISOString(),
  },
];
