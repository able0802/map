import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '@/components/UI/SearchBar';
import CategoryChips from '@/components/UI/CategoryChips';
import TabBar from '@/components/UI/TabBar';
import Card from '@/components/UI/Card';
import MapComponent from '@/components/Map/MapComponent';

const Home = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [activeTab, setActiveTab] = useState('근처');

  const categories = ['전체', '병원', '호텔'];
  const tabs = ['근처', '예약'];

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    if (category === '병원') {
      navigate('/hospital');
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
    { id: 1, category: '성형외과', title: '에이블성형외과', location: '송파역', distance: '7.5km' },
    { id: 2, category: '피부과', title: '샘 클리닉', location: '송파역', distance: '6.5km' },
    { id: 3, category: '한의원', title: '데리칸의원', location: '송파역', distance: '' },
  ];

  const hotels = [
    { id: 1, category: '호텔/리조트', title: '클레이호텔', location: '송파역', distance: '7.5km' },
    { id: 2, category: '호텔/리조트', title: '윌지호텔', location: '송파역', distance: '6.5km' },
    { id: 3, category: '호텔/리조트', title: '아이언호텔', location: '송파역', distance: '' },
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
          <MapComponent height="200px" />
        </div>
        <TabBar tabs={tabs} activeTab={activeTab} onTabChange={handleTabChange} />
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        <section>
          <h2 className="text-xl font-bold mb-4 text-black">근처 인기 병원</h2>
          <div className="flex space-x-3 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4">
            {hospitals.map((hospital) => (
              <Card
                key={hospital.id}
                category={hospital.category}
                title={hospital.title}
                location={hospital.location}
                distance={hospital.distance}
              />
            ))}
          </div>
        </section>

        <div className="h-px bg-gray-200" />

        <section>
          <h2 className="text-xl font-bold mb-4 text-black">근처 인기 숙소</h2>
          <div className="flex space-x-3 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4">
            {hotels.map((hotel) => (
              <Card
                key={hotel.id}
                category={hotel.category}
                title={hotel.title}
                location={hotel.location}
                distance={hotel.distance}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
