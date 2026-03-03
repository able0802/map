import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import SearchBar from '@/components/UI/SearchBar';
import CategoryChips from '@/components/UI/CategoryChips';
import TabBar from '@/components/UI/TabBar';
import Card from '@/components/UI/Card';
import MapComponent from '@/components/Map/MapComponent';

const Hospital = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('병원');
  const [activeTab, setActiveTab] = useState('근처');
  const [selectedFilter, setSelectedFilter] = useState('전체');

  const categories = ['전체', '병원', '호텔'];
  const tabs = ['근처', '예약'];
  const filters = ['전체', '피부과', '성형외과', '외과', '한의원'];

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    if (category === '전체') {
      navigate('/');
    } else if (category === '호텔') {
      navigate('/hotel');
    }
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (tab === '예약') {
        navigate('/reservation');
    }
  };

  const hospitals = [
    {
      id: 1,
      category: '성형외과',
      title: '에이블성형외과',
      location: '강남역',
      distance: '7.5km',
      meta: '운영시간 미등록'
    },
    {
      id: 2,
      category: '성형외과',
      title: '에이블성형외과',
      location: '강남역',
      distance: '7.5km',
      meta: '운영시간 미등록'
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
          <MapComponent height="200px" center={[37.4980, 127.0276]} zoom={14} />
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
        {hospitals.map((hospital) => (
          <Card
            key={hospital.id}
            vertical
            category={hospital.category}
            title={hospital.title}
            location={hospital.location}
            distance={hospital.distance}
            meta={hospital.meta}
          />
        ))}
      </div>
    </div>
  );
};

export default Hospital;
