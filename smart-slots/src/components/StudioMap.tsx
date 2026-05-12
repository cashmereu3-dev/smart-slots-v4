import React, { useEffect, useRef, useState } from 'react';
import { Loader } from '@googlemaps/js-api-loader';

interface StudioMapProps {
  studios: Array<{
    id: string;
    name: string;
    lat: number;
    lng: number;
  }>;
}

export const StudioMap: React.FC<StudioMapProps> = ({ studios }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);

  useEffect(() => {
    const loader = new Loader({
      apiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '',
      version: 'weekly',
    });

    loader.load().then(() => {
      if (mapRef.current) {
        const newMap = new google.maps.Map(mapRef.current, {
          center: { lat: 34.0522, lng: -118.2437 }, // Default LA
          zoom: 12,
          styles: [
            {
              elementType: 'geometry',
              stylers: [{ color: '#0A0E27' }],
            },
            {
              elementType: 'labels.text.stroke',
              stylers: [{ color: '#0A0E27' }],
            },
            {
              elementType: 'labels.text.fill',
              stylers: [{ color: '#00F0FF' }],
            },
            // ... more futuristic styles
          ],
          disableDefaultUI: true,
        });
        setMap(newMap);
      }
    });
  }, []);

  useEffect(() => {
    if (map && studios.length > 0) {
      studios.forEach((studio) => {
        new google.maps.Marker({
          position: { lat: studio.lat, lng: studio.lng },
          map,
          title: studio.name,
          icon: {
            path: google.maps.SymbolPath.CIRCLE,
            fillColor: '#00F0FF',
            fillOpacity: 1,
            strokeWeight: 2,
            strokeColor: '#FFFFFF',
            scale: 8,
          },
        });
      });
      
      const bounds = new google.maps.LatLngBounds();
      studios.forEach(s => bounds.extend({ lat: s.lat, lng: s.lng }));
      map.fitBounds(bounds);
    }
  }, [map, studios]);

  return (
    <div className="w-full h-[400px] rounded-[40px] overflow-hidden border border-white/5 relative glass">
      <div ref={mapRef} className="w-full h-full" />
      <div className="absolute inset-0 pointer-events-none border-[20px] border-space-blue/50 rounded-[40px]" />
    </div>
  );
};

export default StudioMap;
