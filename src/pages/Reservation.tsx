import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '@/components/UI/SearchBar';
import CategoryChips from '@/components/UI/CategoryChips';
import TabBar from '@/components/UI/TabBar';
import MapComponent, { MapComponentRef, MapMarker } from '@/components/Map/MapComponent';

const Reservation = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [activeTab, setActiveTab] = useState('예약');
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [markers, setMarkers] = useState<MapMarker[]>([]);
  const [highlightedMarkerId, setHighlightedMarkerId] = useState<number | string | null>(null);
  const mapRef = useRef<MapComponentRef>(null);

  const categories = ['전체', '병원', '호텔'];
  const tabs = ['근처', '예약'];

  // Mock API Call
  const fetchReservationMapData = async () => {
    // Simulate API call to /api/reservations/map
    return new Promise<MapMarker[]>((resolve) => {
        setTimeout(() => {
            resolve([
                { id: 101, lat: 37.4980, lng: 127.0276, title: '에이블성형외과', thumbnail: 'https://placehold.co/100', price: '예약 시술: 에이블 흡입 시술' },
                { id: 102, lat: 37.5020, lng: 127.1080, title: '클레이호텔', thumbnail: 'https://placehold.co/100', price: '객실명: 풀빌라 독채 2' }
            ]);
        }, 500);
    });
  };

  useEffect(() => {
    // Geolocation
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                setUserLocation([position.coords.latitude, position.coords.longitude]);
                // Initial map view will use user location via MapComponent logic if we pass it as center, 
                // but MapComponent uses `center` prop. 
                // We should update center when user location is found.
                if (mapRef.current) {
                    mapRef.current.setView(position.coords.latitude, position.coords.longitude, 14);
                }
            },
            (error) => {
                console.error("Geolocation error:", error);
                // Fallback to Seoul City Center
                if (mapRef.current) {
                    mapRef.current.setView(37.5665, 126.9780, 14);
                }
            }
        );
    } else {
         // Fallback to Seoul City Center
         if (mapRef.current) {
            mapRef.current.setView(37.5665, 126.9780, 14);
        }
    }

    // Fetch Data
    fetchReservationMapData().then(data => {
        setMarkers(data);
    });
  }, []);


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
    if (tab === '근처') {
        navigate('/');
    }
  };

  const handleCardClick = (id: number, lat?: number, lng?: number) => {
      if (lat && lng) {
          if (mapRef.current) {
              mapRef.current.flyTo(lat, lng, 16);
          }
          setHighlightedMarkerId(id);
          // Scroll map into view smoothly (optional, but requirement says "map scrolls to view top")
          window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
          alert("该预约暂无位置信息");
      }
  };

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

        {/* Map Section */}
        <div className="w-full h-[300px] bg-gray-100 relative z-0 mb-3">
            <MapComponent 
              ref={mapRef} 
              height="100%" 
              markers={markers}
              highlightedMarkerId={highlightedMarkerId}
              userLocation={userLocation}
            />
        </div>

        <TabBar tabs={tabs} activeTab={activeTab} onTabChange={handleTabChange} />
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 relative z-10">
        {/* Hospital Reservation Card */}
        <div 
            className={`bg-white rounded-2xl p-4 shadow-sm border transition-colors cursor-pointer ${highlightedMarkerId === 101 ? 'border-blue-500 ring-1 ring-blue-500' : 'border-gray-100 hover:border-blue-300'}`}
            onClick={() => handleCardClick(101, 37.4980, 127.0276)}
        >
            <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-gray-200 rounded-lg overflow-hidden">
                         {/* Placeholder image */}
                    </div>
                    <div>
                        <h3 className="font-bold text-lg">에이블성형외과</h3>
                        <p className="text-xs text-gray-500">예약 시술: <span className="font-bold text-black">에이블 흡입 시술</span></p>
                    </div>
                </div>
                <span className="text-red-500 font-bold text-sm">D-1</span>
            </div>
            <div className="flex justify-between items-center mt-2">
                 <p className="text-xs text-gray-500">방문일: <span className="font-bold text-black">2026.01.26(월) 10:00</span></p>
                 <div className="flex items-center text-xs text-gray-500">
                    <span>7.5km</span>
                    <span className="mx-1">|</span>
                    <span>강남역</span>
                 </div>
            </div>
             <button className="w-full mt-3 py-2 border border-blue-500 text-blue-500 rounded-lg font-bold text-sm hover:bg-blue-50 transition-colors" onClick={(e) => e.stopPropagation()}>
                택시 호출하기
            </button>
        </div>

        {/* Hotel Reservation Card */}
        <div 
            className={`bg-white rounded-2xl p-4 shadow-sm border transition-colors cursor-pointer ${highlightedMarkerId === 102 ? 'border-blue-500 ring-1 ring-blue-500' : 'border-gray-100 hover:border-blue-300'}`}
            onClick={() => handleCardClick(102, 37.5020, 127.1080)}
        >
            <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-gray-200 rounded-lg overflow-hidden">
                        {/* Placeholder image */}
                    </div>
                    <div>
                        <h3 className="font-bold text-lg">클레이호텔</h3>
                        <p className="text-xs text-gray-500">객실명: <span className="font-bold text-black">풀빌라 독채 2</span></p>
                    </div>
                </div>
                <span className="text-red-500 font-bold text-sm">D-1</span>
            </div>
            <div className="space-y-1 mt-2">
                 <p className="text-xs text-gray-500">체크인: <span className="font-bold text-black">2026년 01월 26일(월) 15:00</span></p>
                 <p className="text-xs text-gray-500">체크아웃: <span className="font-bold text-black">2026년 01월 28일(수) 11:00</span></p>
            </div>
            <div className="flex items-center text-xs text-gray-500 mt-2">
                <span>7.5km</span>
                <span className="mx-1">|</span>
                <span>서울특별시 송파대로 381</span>
            </div>
             <button className="w-full mt-3 py-2 border border-blue-500 text-blue-500 rounded-lg font-bold text-sm hover:bg-blue-50 transition-colors" onClick={(e) => e.stopPropagation()}>
                택시 호출하기
            </button>
        </div>
      </div>
    </div>
  );
};

export default Reservation;
