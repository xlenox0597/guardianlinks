'use client';

import { Map, AdvancedMarker } from '@vis.gl/react-google-maps';
import { MapPin } from 'lucide-react';

type MapDisplayProps = {
  userLocation: { lat: number; lng: number } | null;
};

export function MapDisplay({ userLocation }: MapDisplayProps) {
  const position = userLocation || { lat: 37.7749, lng: -122.4194 };

  return (
    <div className="h-full w-full">
      <Map
        mapId={'guardian-link-map'}
        zoom={15}
        center={position}
        gestureHandling={'greedy'}
        disableDefaultUI={true}
      >
        {userLocation && (
          <AdvancedMarker position={position}>
            <div className="relative flex h-8 w-8 items-center justify-center">
              <div className="absolute h-8 w-8 rounded-full bg-primary/50 pulse-animation" />
              <MapPin className="h-6 w-6 fill-primary text-primary-foreground" />
            </div>
          </AdvancedMarker>
        )}
      </Map>
    </div>
  );
}
