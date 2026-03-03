import React, { useEffect, useState, forwardRef, useImperativeHandle } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Locate, Minus, Plus, RefreshCcw } from 'lucide-react';

// Fix for default marker icon in Leaflet with Webpack/Vite
// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom Highlight Icon
const highlightIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [32, 48], // Scaled to look like 32x32 roughly for the main part? Standard is 25x41. 
  // Requirement says 32x32 px. Let's use a custom div icon or resize.
  // Standard blue icon is close enough, let's use standard sizing but maybe slightly larger.
  // Actually, let's force size.
  iconAnchor: [16, 48],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Blue highlight icon (32x32 visual size approx)
const blueIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41], // Standard size
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

export interface MapMarker {
  id: number | string;
  lat: number;
  lng: number;
  title: string;
  thumbnail?: string;
  price?: string;
  link?: string;
}

interface MapComponentProps {
  onMapLoad?: () => void;
  height?: string;
  className?: string;
  center?: [number, number];
  zoom?: number;
  markers?: MapMarker[];
  highlightedMarkerId?: number | string | null;
  userLocation?: [number, number] | null;
}

export interface MapComponentRef {
  flyTo: (lat: number, lng: number, zoom?: number) => void;
  setView: (lat: number, lng: number, zoom?: number) => void;
}

// Initial position (Songpa Station, Seoul based on screenshots)
const INITIAL_CENTER: [number, number] = [37.4997, 127.1122];
const INITIAL_ZOOM = 14;
const MIN_ZOOM = 10;
const MAX_ZOOM = 18;

// Component to handle map actions accessible via hooks
const MapController = ({ 
  onLoad, 
  setMap,
  center,
  zoom
}: { 
  onLoad?: () => void; 
  setMap: (map: L.Map) => void;
  center?: [number, number];
  zoom?: number;
}) => {
  const map = useMap();

  useEffect(() => {
    setMap(map);
    if (onLoad) {
      onLoad();
    }
  }, [map, onLoad, setMap]);

  // Handle center/zoom updates if passed as props dynamically
  useEffect(() => {
    if (center) {
      map.setView(center, zoom || map.getZoom());
    }
  }, [center, zoom, map]);

  return null;
};

const MapComponent = forwardRef<MapComponentRef, MapComponentProps>(({ 
  onMapLoad, 
  height = '250px',
  className = '',
  center = INITIAL_CENTER,
  zoom = INITIAL_ZOOM,
  markers = [],
  highlightedMarkerId = null,
  userLocation
}, ref) => {
  const [map, setMap] = useState<L.Map | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useImperativeHandle(ref, () => ({
    flyTo: (lat: number, lng: number, zoom?: number) => {
      if (map) {
        map.flyTo([lat, lng], zoom || 16, {
          duration: 1
        });
      }
    },
    setView: (lat: number, lng: number, zoom?: number) => {
      if (map) {
        map.setView([lat, lng], zoom || map.getZoom());
      }
    }
  }));

  const handleZoomIn = () => {
    if (map) map.zoomIn();
  };

  const handleZoomOut = () => {
    if (map) map.zoomOut();
  };

  const handleReset = () => {
    if (map) {
      map.setView(center, zoom);
    }
  };

  const handleMapReady = () => {
    setIsLoading(false);
    if (onMapLoad) onMapLoad();
  };

  return (
    <div 
      className={`relative w-full overflow-hidden border border-gray-200 shadow-inner ${className}`} 
      style={{ height, zIndex: 0 }}
    >
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 z-50">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <span className="ml-2 text-sm text-gray-500">지도 불러오는 중...</span>
        </div>
      )}
      
      {loadError && (
        <div className="absolute inset-0 flex items-center justify-center bg-red-50 z-50">
          <p className="text-red-500 text-sm">{loadError}</p>
        </div>
      )}

      <MapContainer
        center={center}
        zoom={zoom}
        minZoom={MIN_ZOOM}
        maxZoom={MAX_ZOOM}
        scrollWheelZoom={true}
        dragging={true}
        doubleClickZoom={true}
        zoomControl={false}
        style={{ height: '100%', width: '100%' }}
        placeholder={<div className="h-full w-full bg-gray-100 animate-pulse" />}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          eventHandlers={{
            tileerror: () => {
              setLoadError('지도를 불러오는데 실패했습니다.');
              setIsLoading(false);
            },
            load: () => setIsLoading(false)
          }}
        />
        
        {/* User Location Marker */}
        {userLocation && (
           <Marker position={userLocation} icon={new L.Icon({
               iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
               shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
               iconSize: [25, 41],
               iconAnchor: [12, 41],
               popupAnchor: [1, -34],
               shadowSize: [41, 41]
           })}>
              <Popup>내 위치</Popup>
           </Marker>
        )}

        {/* Data Markers */}
        {markers.map(marker => (
          <Marker 
            key={marker.id} 
            position={[marker.lat, marker.lng]}
            icon={highlightedMarkerId === marker.id ? blueIcon : new L.Icon.Default()}
            zIndexOffset={highlightedMarkerId === marker.id ? 1000 : 0}
          >
            <Popup>
              <div className="p-1">
                <h3 className="font-bold text-sm mb-1">{marker.title}</h3>
                {marker.thumbnail && <img src={marker.thumbnail} alt={marker.title} className="w-full h-20 object-cover rounded mb-1" />}
                {marker.price && <p className="text-xs text-gray-600 mb-1">{marker.price}</p>}
                {marker.link && (
                  <a href={marker.link} className="block text-center bg-blue-500 text-white text-xs py-1 rounded mt-1">
                    바로가기
                  </a>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
        
        <MapController onLoad={handleMapReady} setMap={setMap} />
      </MapContainer>

      {/* Custom Controls */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-2 z-[400]">
        <button
          onClick={handleZoomIn}
          className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50 active:bg-gray-100 focus:outline-none transition-colors"
          aria-label="Zoom In"
        >
          <Plus size={20} className="text-gray-700" />
        </button>
        <button
          onClick={handleZoomOut}
          className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50 active:bg-gray-100 focus:outline-none transition-colors"
          aria-label="Zoom Out"
        >
          <Minus size={20} className="text-gray-700" />
        </button>
        <button
          onClick={handleReset}
          className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50 active:bg-gray-100 focus:outline-none transition-colors"
          aria-label="Reset Map"
        >
          <RefreshCcw size={20} className="text-gray-700" />
        </button>
      </div>
    </div>
  );
});

export default MapComponent;
