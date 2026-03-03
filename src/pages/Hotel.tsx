import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import SearchBar from '@/components/UI/SearchBar';
import CategoryChips from '@/components/UI/CategoryChips';
import TabBar from '@/components/UI/TabBar';
import Card from '@/components/UI/Card';
import MapComponent from '@/components/Map/MapComponent';

const Hotel = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('호텔');
  const [activeTab, setActiveTab] = useState('근처');
  const [selectedFilter, setSelectedFilter] = useState('전체');

  const categories = ['전체', '병원', '호텔'];
  const tabs = ['근처', '예약'];
  const filters = ['전체', '호텔/리조트', '게스트하우스', '한옥'];

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    if (category === '전체') {
      navigate('/');
    } else if (category === '병원') {
      navigate('/hospital');
    }
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (tab === '예약') {
        navigate('/reservation');
    }
  };

  const hotels = [
    {
      id: 1,
      category: '호텔/리조트',
      title: '클레이호텔',
      location: '서울특별시 송파대로 381',
      distance: '7.5km',
    },
    {
      id: 2,
      category: '호텔/리조트',
      title: '에이블호텔',
      location: '서울특별시 송파대로 381',
      distance: '7.5km',
    },
  ];

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-white p-4 pb-0 sticky top-0 z-10 shadow-sm">
        <div className="mb-3">
          <SearchBar />
        </div>
        <div className="mb-3">
          <CategoryChips
            categories={categories}
            selectedCategory={selectedCategory}
            onSelect={handleCategorySelect}
          />
        </div>
        <div className="mb-3">
          <MapComponent height="200px" center={[37.5020, 127.1080]} zoom={14} />
        </div>
        <TabBar tabs={tabs} activeTab={activeTab} onTabChange={handleTabChange} />
        
        <div className="flex justify-between items-center py-3 border-b border-gray-100">
            <div className="flex-1 overflow-x-auto scrollbar-hide">
                <CategoryChips 
                    categories={filters} 
                    selectedCategory={selectedFilter} 
                    onSelect={setSelectedFilter} 
                />
            </div>
            <div className="flex items-center pl-4 border-l border-gray-200 ml-2">
                <SlidersHorizontal size={16} className="text-black mr-1" />
                <span className="text-sm font-medium whitespace-nowrap">거리순</span>
            </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {hotels.map((hotel) => (
          <Card
            key={hotel.id}
            vertical
            category={hotel.category}
            title={hotel.title}
            location={hotel.location}
            distance={hotel.distance}
          />
        ))}
      </div>
    </div>
  );
};

export default Hotel;
