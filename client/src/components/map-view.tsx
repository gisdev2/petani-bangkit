import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Polygon, Popup, GeoJSON, useMap } from 'react-leaflet';
import { Plantation } from '@/lib/types';
import { generatePolygon } from '@/lib/mock-data';
import { DistrictData, getGeometryForMap, calculateBounds } from '@/lib/geojson-utils';
import { DistrictPopup } from './district-popup';
import { getTileUrl } from '@/lib/gee-api';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon in Leaflet with Webpack/Vite
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Helper function to extract coordinates from geometry
function getCoordinatesFromGeometry(geometry: any): [number, number][] {
  if (!geometry) return [];
  
  try {
    // Handle Polygon
    if (geometry.type === 'Polygon' && geometry.coordinates && geometry.coordinates[0]) {
      const ring = geometry.coordinates[0];
      return ring.map((coord: any) => [coord[1], coord[0]]);
    }
    
    // Handle MultiPolygon
    if (geometry.type === 'MultiPolygon' && geometry.coordinates && geometry.coordinates[0] && geometry.coordinates[0][0]) {
      const ring = geometry.coordinates[0][0];
      return ring.map((coord: any) => [coord[1], coord[0]]);
    }
  } catch (e) {
    console.error('Error extracting coordinates:', e);
  }
  
  return [];
}

interface MapViewProps {
  plantations: Plantation[];
  center?: [number, number];
  zoom?: number;
  uploadedGeojson?: any;
  analyzeResult?: any;
  dateRange?: [number, number];
  selectedCommodities?: string[];
  selectedDistrict?: DistrictData;
  floodGeojson?: any;
  landslideGeojson?: any;
  cocoaGeojson?: any;
  coffeeGeojson?: any;
}

const SEVERITY_COLORS = {
  high: '#ef4444', // Red-500
  medium: '#f97316', // Orange-500
  low: '#eab308', // Yellow-500
  none: '#22c55e', // Green-500
};

// Static styles to prevent re-renders
const FLOOD_STYLE = {
  color: '#DC2626',
  fillColor: '#3B82F6',
  fillOpacity: 0.5,
  weight: 1.5
};

const LANDSLIDE_STYLE = {
  color: '#D97706',
  fillColor: '#F97316',
  fillOpacity: 0.5,
  weight: 1.5
};

const COCOA_STYLE = {
  color: '#78350F',
  fillColor: '#92400E',
  fillOpacity: 0.4,
  weight: 1.5
};

const COFFEE_STYLE = {
  color: '#6F4E37',
  fillColor: '#8B4513',
  fillOpacity: 0.4,
  weight: 1.5
};

const BOUNDARY_STYLE = {
  color: '#EF4444',
  fillColor: 'transparent',
  fillOpacity: 0,
  weight: 3
};

// Component to handle map bounds
function MapBoundsHandler({ selectedDistrict, uploadedGeojson }: { selectedDistrict?: DistrictData; uploadedGeojson?: any }) {
  const map = useMap();
  
  useEffect(() => {
    if (selectedDistrict) {
      // Try to use uploaded GeoJSON geometry if available
      const matchedFeature = uploadedGeojson?.features?.find((f: any) => f.properties?.gaul2_name === selectedDistrict.gaul2_name);
      const geomToUse = matchedFeature ? matchedFeature.geometry : selectedDistrict.geometry;
      
      const bounds = calculateBounds(geomToUse);
      console.log('Calculated bounds:', bounds);
      if (bounds) {
        map.fitBounds(bounds, { padding: [50, 50] });
      }
    }
  }, [selectedDistrict, uploadedGeojson, map]);
  
  return null;
}

export function MapView({
  plantations,
  center = [4.65, 99.08],
  zoom = 11,
  uploadedGeojson,
  analyzeResult,
  dateRange = [2021, 2025],
  selectedCommodities = [],
  selectedDistrict,
  floodGeojson,
  landslideGeojson,
  cocoaGeojson,
  coffeeGeojson,
}: MapViewProps) {
  // Basemap state: 'osm' | 'satellite' | 'dark'
  const [basemap, setBasemap] = useState<'osm' | 'satellite' | 'dark'>('osm');
  // Ref for map instance
  const mapRef = useRef<L.Map | null>(null);

  // District popup state
  const [selectedDistrictForPopup, setSelectedDistrictForPopup] = useState<DistrictData | null>(null);

  // Helper function to find matching feature from uploadedGeojson
  const getMatchingFeatureFromUploadedGeojson = (gaul2Name: string) => {
    if (!uploadedGeojson || !uploadedGeojson.features) return null;
    return uploadedGeojson.features.find((feature: any) => {
      return feature.properties && feature.properties.gaul2_name === gaul2Name;
    });
  };

  // Simplified layer toggles - only 5 main layers
  const [showBoundary, setShowBoundary] = useState(true);
  const [showFlood, setShowFlood] = useState(false);
  const [showLandslide, setShowLandslide] = useState(false);
  const [showCocoa, setShowCocoa] = useState(false);
  const [showCoffee, setShowCoffee] = useState(false);

  // Auto-enable layers when district is selected - DISABLED as per request
  /*
  useEffect(() => {
    if (selectedDistrict) {
      setShowFlood(true);
      setShowLandslide(true);
      setShowCocoa(true);
      setShowCoffee(true);
    }
  }, [selectedDistrict]);
  */

  // Helper for popup info
  const renderAnalyzePopup = () => {
    if (!analyzeResult || analyzeResult.status !== 'success') {
      return <div className="text-sm">No analysis data.</div>;
    }

    return (
      <div
        className="bg-white rounded-lg shadow-lg p-4 min-w-[220px] border border-brown-200"
        style={{ color: '#5B4636' }}
      >
        <h3 className="font-bold text-lg mb-2 text-brown-900">Flood Analysis</h3>
        <div className="text-xs mb-2 text-brown-700">
          <div>
            <b>Period:</b> {analyzeResult.analysis_period}
          </div>
          <div>
            <b>Total Area:</b> {analyzeResult.total_area_hectares} Ha
          </div>
          <div>
            <b>Flood Hazard Index:</b> {analyzeResult.flood_hazard_index}
          </div>
        </div>
        <div className="text-xs mb-2">
          <b>Yearly Flood Area:</b>
          <ul className="ml-3 list-disc">
            {analyzeResult.yearly_statistics?.map((y: any) => (
              <li key={y.year}>
                {y.year}: {y.flood_area_hectares} Ha
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  };

  // Basemap tile URLs and attribution
  const basemapLayers = {
    osm: {
      url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    },
    satellite: {
      url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      attribution:
        'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
    },
    dark: {
      url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
      attribution: '&copy; <a href="https://carto.com/attributions">CARTO</a>',
    },
  };

  return (
    <>
      <div className="h-full w-full relative z-0">
        <MapContainer
          center={center}
          zoom={zoom}
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom
          preferCanvas={true}
        >
          <MapBoundsHandler selectedDistrict={selectedDistrict} uploadedGeojson={uploadedGeojson} />
          <TileLayer
            attribution={basemapLayers[basemap].attribution}
            url={basemapLayers[basemap].url}
          />



          {/* District Boundary Layer */}
          {selectedDistrict && showBoundary && (() => {
            const gaul_feature = { type: 'Feature' as const, geometry: selectedDistrict.geometry, properties: selectedDistrict.properties };
            return <GeoJSON key={`boundary-${selectedDistrict.gaul2_code}`} data={gaul_feature} style={BOUNDARY_STYLE} />;
          })()}

          {/* Flood Data Layer - GEE Tiles */}
          {selectedDistrict && showFlood && (
            <TileLayer
              url={getTileUrl('flood', 'flood_hazard', selectedDistrict.gaul1_name, selectedDistrict.gaul2_name)}
              opacity={0.7}
              zIndex={10}
            />
          )}

          {/* Landslide Data Layer - GEE Tiles */}
          {selectedDistrict && showLandslide && (
            <TileLayer
              url={getTileUrl('landslide', 'landslide_nov_dec_2025', selectedDistrict.gaul1_name, selectedDistrict.gaul2_name)}
              opacity={0.7}
              zIndex={20}
            />
          )}

          {/* Cocoa Plantation Layer - GEE Tiles */}
          {selectedDistrict && showCocoa && (
            <TileLayer
              url={getTileUrl('commodity', 'cocoa', selectedDistrict.gaul1_name, selectedDistrict.gaul2_name)}
              opacity={0.6}
              zIndex={30}
            />
          )}

          {/* Coffee Plantation Layer - GEE Tiles */}
          {selectedDistrict && showCoffee && (
            <TileLayer
              url={getTileUrl('commodity', 'coffee', selectedDistrict.gaul1_name, selectedDistrict.gaul2_name)}
              opacity={0.6}
              zIndex={30}
            />
          )}

          {/* Uploaded GeoJSON Polygon */}
          {uploadedGeojson && !selectedDistrict && (
            <GeoJSON
              data={uploadedGeojson}
              style={{ color: '#8B5C2A', fillColor: 'transparent', fillOpacity: 0, weight: 3 }}
            >
              <Popup>{renderAnalyzePopup()}</Popup>
            </GeoJSON>
          )}

          {/* Plantations polygons (default) */}
          {plantations.map((p) => {
            const polyCoords = p.polygon || generatePolygon(p.coordinates);
            const color = p.impact ? SEVERITY_COLORS[p.impact.severity] : '#94a3b8';

            return (
              <Polygon
                key={p.id}
                positions={polyCoords}
                pathOptions={{
                  color: color as string,
                  fillColor: color,
                  fillOpacity: 0.2,
                  weight: 2,
                }}
              >
                <Popup>
                  <div className="p-2 min-w-[200px]">
                    <h3 className="font-heading font-bold text-lg mb-1">{p.name}</h3>
                    <div className="text-sm space-y-1 text-muted-foreground">
                      <p>
                        <span className="font-medium text-foreground">Owner:</span> {p.owner}
                      </p>
                      <p>
                        <span className="font-medium text-foreground">Type:</span> {p.cropType}
                      </p>
                      <p>
                        <span className="font-medium text-foreground">Area:</span> {p.areaHa} Ha
                      </p>
                      <div className="mt-2 pt-2 border-t">
                        <p className="flex items-center justify-between">
                          <span className="font-medium text-foreground">Impact:</span>
                          <span
                            className="px-2 py-0.5 rounded text-xs font-bold text-white capitalize"
                            style={{ backgroundColor: color }}
                          >
                            {p.impact?.severity || 'Unknown'}
                          </span>
                        </p>
                        {p.impact?.isFlooded && (
                          <p className="text-xs text-blue-600 mt-1 flex items-center gap-1">
                            💧 Flood Detected
                          </p>
                        )}
                        {p.impact?.isLandslide && (
                          <p className="text-xs text-amber-700 mt-1 flex items-center gap-1">
                            ⛰️ Landslide Risk
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </Popup>
              </Polygon>
            );
          })}
        </MapContainer>

        {/* Modern Layer Controls & Legend only after data uploaded */}
        {uploadedGeojson && (
          <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-3 items-end">
            
            {/* Basemap Switcher */}
            <div className="bg-white/95 rounded-xl shadow-lg border px-4 py-2 min-w-[180px] max-w-[240px] mb-2">
              <div className="font-bold text-xs mb-2 text-primary flex items-center gap-2">
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                  <path
                    d="M12 2v20M2 12h20"
                    stroke="#4F46E5"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Basemap
              </div>
              <div className="flex gap-2">
                <button
                  className={`px-2 py-1 rounded text-xs font-semibold border ${
                    basemap === 'osm'
                      ? 'bg-indigo-100 border-indigo-400 text-indigo-700'
                      : 'bg-white border-gray-300 text-gray-700'
                  }`}
                  onClick={() => setBasemap('osm')}
                  type="button"
                >
                  Street
                </button>
                <button
                  className={`px-2 py-1 rounded text-xs font-semibold border ${
                    basemap === 'satellite'
                      ? 'bg-indigo-100 border-indigo-400 text-indigo-700'
                      : 'bg-white border-gray-300 text-gray-700'
                  }`}
                  onClick={() => setBasemap('satellite')}
                  type="button"
                >
                  Satellite
                </button>
                <button
                  className={`px-2 py-1 rounded text-xs font-semibold border ${
                    basemap === 'dark'
                      ? 'bg-indigo-100 border-indigo-400 text-indigo-700'
                      : 'bg-white border-gray-300 text-gray-700'
                  }`}
                  onClick={() => setBasemap('dark')}
                  type="button"
                >
                  Dark
                </button>
              </div>
            </div>
          </div>
        )}

          {/* Layer Controls - Moved to Left */}
          {uploadedGeojson && (
          <div className="absolute top-4 left-4 z-[1000] bg-white/95 rounded-xl shadow-lg border px-4 py-3 min-w-[220px] max-w-[260px]">
              <div className="font-bold text-xs mb-3 text-primary flex items-center gap-2">
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                  <path d="M3 6h18M3 12h18M3 18h18" stroke="#4F46E5" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                Layers
              </div>

              <div className="space-y-3">
                {/* Flood Toggle */}
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 text-xs font-medium cursor-pointer">
                      <div className={`w-5 h-5 rounded flex items-center justify-center transition-colors ${showFlood ? 'bg-green-500 text-white' : 'bg-white border border-gray-300'}`}>
                        {showFlood && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>}
                      </div>
                      <input type="checkbox" className="hidden" checked={showFlood} onChange={(e) => setShowFlood(e.target.checked)} />
                      <span>Flood Hazard</span>
                    </label>
                  </div>
                  {/* Legend Gradient */}
                  <div className="pl-7 pr-1">
                    <div className="flex h-2 w-full rounded-sm overflow-hidden">
                      <div className="flex-1" style={{ backgroundColor: '#FAE7E8' }}></div>
                      <div className="flex-1" style={{ backgroundColor: '#FAD6D9' }}></div>
                      <div className="flex-1" style={{ backgroundColor: '#FAB3B7' }}></div>
                      <div className="flex-1" style={{ backgroundColor: '#FB9A9C' }}></div>
                      <div className="flex-1" style={{ backgroundColor: '#FB7D7E' }}></div>
                    </div>
                    <div className="flex justify-between text-[9px] text-gray-500 mt-0.5">
                      <span>Very low</span>
                      <span>Very high</span>
                    </div>
                  </div>
                </div>

                {/* Landslide Toggle */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-xs font-medium cursor-pointer">
                    <div className={`w-5 h-5 rounded flex items-center justify-center transition-colors ${showLandslide ? 'bg-green-500 text-white' : 'bg-white border border-gray-300'}`}>
                      {showLandslide && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>}
                    </div>
                    <input type="checkbox" className="hidden" checked={showLandslide} onChange={(e) => setShowLandslide(e.target.checked)} />
                    <span>Landslide</span>
                  </label>
                  <div className="w-5 h-5 rounded bg-orange-400/50 border border-orange-400"></div>
                </div>

                <div className="h-px bg-gray-200 my-2"></div>
                
                <div className="font-semibold text-xs text-gray-700 mb-2">Commodity</div>

                {/* Cocoa Toggle */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-xs font-medium cursor-pointer">
                    <div className={`w-5 h-5 rounded flex items-center justify-center transition-colors ${showCocoa ? 'bg-green-500 text-white' : 'bg-white border border-gray-300'}`}>
                      {showCocoa && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>}
                    </div>
                    <input type="checkbox" className="hidden" checked={showCocoa} onChange={(e) => setShowCocoa(e.target.checked)} />
                    <span>Cocoa</span>
                  </label>
                  <div className="w-5 h-5 rounded bg-[#00994C]"></div>
                </div>

                {/* Coffee Toggle */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-xs font-medium cursor-pointer">
                    <div className={`w-5 h-5 rounded flex items-center justify-center transition-colors ${showCoffee ? 'bg-green-500 text-white' : 'bg-white border border-gray-300'}`}>
                      {showCoffee && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>}
                    </div>
                    <input type="checkbox" className="hidden" checked={showCoffee} onChange={(e) => setShowCoffee(e.target.checked)} />
                    <span>Coffee</span>
                  </label>
                  <div className="w-5 h-5 rounded bg-[#66CC80]"></div>
                </div>

              </div>
            </div>
          )}
      </div>
    </>
  );
}
