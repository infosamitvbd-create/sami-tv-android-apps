import React from 'react';
import { CATEGORIES } from '../constants';
import { cn } from '../lib/utils';
import * as Icons from 'lucide-react';

interface CategoryBarProps {
  selectedCategory: string;
  onSelect: (id: string) => void;
}

export function CategoryBar({ selectedCategory, onSelect }: CategoryBarProps) {
  return (
    <div className="flex items-center space-x-4 overflow-x-auto px-6 py-4 no-scrollbar">
      {CATEGORIES.map((category) => {
        const Icon = (Icons as any)[category.icon];
        const isActive = selectedCategory === category.id;

        return (
          <button
            key={category.id}
            onClick={() => onSelect(category.id)}
            className={cn(
              "flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition-all",
              isActive 
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" 
                : "bg-white/5 text-gray-400 hover:bg-white/10"
            )}
          >
            {Icon && <Icon className="w-4 h-4" />}
            <span className="text-sm font-medium">{category.name}</span>
          </button>
        );
      })}
    </div>
  );
}
