import React from 'react';
import { MapPin } from 'lucide-react';

interface CardProps {
  category: string;
  title: string;
  location: string;
  distance?: string;
  imageUrl?: string;
  vertical?: boolean;
  meta?: string;
}

const Card: React.FC<CardProps> = ({ category, title, location, distance, imageUrl, vertical = false, meta }) => {
  if (vertical) {
    return (
      <div className="flex bg-white p-4 border-b border-gray-100 last:border-b-0 gap-4">
        <div className="w-24 h-24 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden">
          {imageUrl && <img src={imageUrl} alt={title} className="w-full h-full object-cover" />}
        </div>
        <div className="flex flex-col justify-center">
          <span className="text-primary text-xs font-bold mb-1">{category}</span>
          <h3 className="text-lg font-bold text-black mb-1">{title}</h3>
          <div className="flex items-center text-gray-500 text-xs">
            {distance && <span>{distance}</span>}
            <span className="mx-1">|</span>
            <span>{location}</span>
            {meta && (
              <>
                <span className="mx-1">|</span>
                <span>{meta}</span>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-w-[140px] w-[140px]">
      <div className="w-full h-[140px] bg-gray-200 rounded-xl mb-3 overflow-hidden">
        {imageUrl && <img src={imageUrl} alt={title} className="w-full h-full object-cover" />}
      </div>
      <span className="text-primary text-xs font-bold mb-1">{category}</span>
      <h3 className="text-base font-bold text-black mb-1 truncate">{title}</h3>
      <div className="flex items-center text-gray-500 text-xs">
        <MapPin size={12} className="mr-1" />
        <span className="truncate">{location}</span>
        {distance && <span className="ml-2">{distance}</span>}
      </div>
    </div>
  );
};

export default Card;
