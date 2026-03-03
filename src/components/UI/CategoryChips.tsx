import React from 'react';
import { cn } from '@/utils/cn';

interface CategoryChipsProps {
  categories: string[];
  selectedCategory: string;
  onSelect: (category: string) => void;
}

const CategoryChips: React.FC<CategoryChipsProps> = ({ categories, selectedCategory, onSelect }) => {
  return (
    <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelect(category)}
          className={cn(
            "px-4 py-1.5 rounded-full text-sm font-medium border shadow-sm whitespace-nowrap transition-colors",
            selectedCategory === category
              ? "bg-primary text-white border-primary"
              : "bg-white text-black border-black hover:bg-gray-50"
          )}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryChips;
