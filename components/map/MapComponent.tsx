'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { MapContainer, GeoJSON, ZoomControl, useMap } from 'react-leaflet';
import type { FeatureCollection, Feature, Geometry } from 'geojson';
import type { Layer, LeafletMouseEvent, Map as LeafletMap } from 'leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { X } from 'lucide-react';
import MapLegend from './MapLegend';
import MapCard from './MapCard';
import BoothPanel from './BoothPanel';
import CompareModal from './CompareModal';
import { useCampaignStore } from '@/store/campaignStore';

// Grey blank slate color for initial view
const DEFAULT_FILL_COLOR = '#4B5563';
const BORDER_COLOR = '#6B7280';

// Component to handle zoom to constituency
function ZoomToConstituency({
    geoData,
    selectedName
}: {
    geoData: FeatureCollection | null;
    selectedName: string | null;
}) {
    const map = useMap();

    useEffect(() => {
        if (!geoData || !selectedName) return;

        const feature = geoData.features.find(f => {
            const name = f.properties?.pc_name || f.properties?.PC_NAME || f.properties?.name || '';
            return name.toLowerCase().includes(selectedName.toLowerCase()) ||
                selectedName.toLowerCase().includes(name.toLowerCase());
        });

        if (feature) {
            const layer = L.geoJSON(feature);
            const bounds = layer.getBounds();
            map.fitBounds(bounds, {
                padding: [50, 50],
                maxZoom: 9,
                animate: true,
                duration: 0.5
            });
        }
    }, [geoData, selectedName, map]);

    return null;
}

export default function MapComponent() {
    const [geoData, setGeoData] = useState<FeatureCollection | null>(null);
    const [selectedConstituency, setSelectedConstituency] = useState<{ id: number; name: string } | null>(null);
    const [compareModalData, setCompareModalData] = useState<[{ id: number; name: string }, { id: number; name: string }] | null>(null);
    const mapRef = useRef<LeafletMap | null>(null);

    const {
        selectedConstituency: headerSelectedConstituency,
        compareMode,
        compareFirst,
        completeCompare,
        cancelCompare,
    } = useCampaignStore();

    useEffect(() => {
        fetch('/data/constituencies.geojson')
            .then(res => res.json())
            .then(data => setGeoData(data))
            .catch(err => console.error('Failed to load GeoJSON:', err));
    }, []);

    const getFeatureStyle = useCallback((feature: Feature | undefined) => {
        if (!feature) return {};
        return {
            fillColor: DEFAULT_FILL_COLOR,
            weight: 0.5,
            opacity: 0.8,
            color: BORDER_COLOR,
            fillOpacity: 0.9,
        };
    }, []);

    const handleConstituencyClick = useCallback((feature: Feature) => {
        const pcId = feature.properties?.pc_id || feature.properties?.PC_ID || Math.floor(Math.random() * 543) + 1;
        const pcName = feature.properties?.pc_name || feature.properties?.PC_NAME || feature.properties?.name || 'Unknown';

        const constituencyData = { id: pcId, name: pcName };

        // If in compare mode, complete the comparison
        if (compareMode && compareFirst) {
            const result = completeCompare(constituencyData);
            if (result) {
                setCompareModalData(result);
            }
        } else {
            setSelectedConstituency(constituencyData);
        }
    }, [compareMode, compareFirst, completeCompare]);

    const onEachFeature = useCallback((feature: Feature<Geometry, any>, layer: Layer) => {
        layer.on({
            mouseover: (e: LeafletMouseEvent) => {
                const target = e.target;
                target.setStyle({
                    weight: 1.5,
                    color: '#9CA3AF',
                    fillOpacity: 0.7,
                    fillColor: '#374151',
                });
                target.bringToFront();
            },
            mouseout: (e: LeafletMouseEvent) => {
                const target = e.target;
                target.setStyle({
                    weight: 0.5,
                    color: BORDER_COLOR,
                    fillOpacity: 0.9,
                    fillColor: DEFAULT_FILL_COLOR,
                });
            },
            click: () => {
                handleConstituencyClick(feature);
            },
        });
    }, [handleConstituencyClick]);

    const indiaBounds: [[number, number], [number, number]] = [[6.5, 68], [37.5, 97.5]];
    const indiaCenter: [number, number] = [22.5, 82.5];

    return (
        <div className="relative w-full h-full">
            <MapContainer
                ref={mapRef}
                center={indiaCenter}
                zoom={5}
                minZoom={4}
                maxZoom={12}
                maxBounds={indiaBounds}
                maxBoundsViscosity={1.0}
                zoomControl={false}
                attributionControl={false}
                style={{
                    height: '100%',
                    width: '100%',
                    background: '#FFFFFF'
                }}
            >
                <ZoomControl position="topleft" />

                {geoData && (
                    <>
                        <GeoJSON
                            data={geoData}
                            style={getFeatureStyle}
                            onEachFeature={onEachFeature}
                        />
                        <ZoomToConstituency
                            geoData={geoData}
                            selectedName={headerSelectedConstituency}
                        />
                    </>
                )}
            </MapContainer>

            {/* Map Legend - Bottom Left */}
            <MapLegend />

            {/* Booth Panel - Left side */}
            <BoothPanel />

            {/* Compare Mode Toast */}
            {compareMode && compareFirst && (
                <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white px-4 py-2 rounded-lg shadow-lg z-[1100] flex items-center gap-2">
                    <span>Comparing <strong>{compareFirst.name}</strong> — Click another constituency</span>
                    <button
                        onClick={cancelCompare}
                        className="ml-2 text-indigo-200 hover:text-white"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>
            )}

            {/* Map Card - Right side when constituency selected */}
            {selectedConstituency && !compareMode && (
                <MapCard
                    data={selectedConstituency}
                    onClose={() => setSelectedConstituency(null)}
                />
            )}

            {/* Compare Modal */}
            {compareModalData && (
                <CompareModal
                    constituency1={compareModalData[0]}
                    constituency2={compareModalData[1]}
                    onClose={() => setCompareModalData(null)}
                />
            )}
        </div>
    );
}

