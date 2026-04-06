export interface ContentItem {
  id: string;
  title: string;
  thumbnail: string;
  category: string;
  description: string;
  isLive?: boolean;
  rating?: number;
  year?: number;
  duration?: string;
  streamUrl?: string;
  createdAt?: any;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}
