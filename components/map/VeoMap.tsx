'use client';

import dynamic from 'next/dynamic';

// Dynamically import the map to avoid SSR issues with Leaflet
const MapComponent = dynamic(() => import('./MapComponent'), {
    ssr: false,
    loading: () => (
        <div className="w-full h-full bg-gray-100 animate-pulse flex items-center justify-center">
            <span className="text-gray-500">Loading map...</span>
        </div>
    ),
});

export default function VeoMap() {
    return (
        <div className="relative w-full h-full min-h-[500px] bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200">
            <MapComponent />
        </div>
    );
}
