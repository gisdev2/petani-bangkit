import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Polygon, Popup, GeoJSON, useMap } from 'react-leaflet';
import { Plantation } from '@/lib/types';
import { generatePolygon } from '@/lib/mock-data';
import { DistrictData, getGeometryForMap, calculateBounds } from '@/lib/geojson-utils';
import { DistrictPopup } from './district-popup';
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
}

const SEVERITY_COLORS = {
  high: '#ef4444', // Red-500
  medium: '#f97316', // Orange-500
  low: '#eab308', // Yellow-500
  none: '#22c55e', // Green-500
};

// Component to handle map bounds
function MapBoundsHandler({ selectedDistrict }: { selectedDistrict?: DistrictData }) {
  const map = useMap();
  
  useEffect(() => {
    if (selectedDistrict) {
      const bounds = calculateBounds(selectedDistrict.geometry);
      if (bounds) {
        map.fitBounds(bounds, { padding: [50, 50] });
      }
    }
  }, [selectedDistrict, map]);
  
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
}: MapViewProps) {
  // Basemap state: 'osm' | 'satellite' | 'dark'
  const [basemap, setBasemap] = useState<'osm' | 'satellite' | 'dark'>('osm');
  // Ref for map instance
  const mapRef = useRef<L.Map | null>(null);

  // Modal state for References
  const [showReferences, setShowReferences] = useState(false);

  // District popup state
  const [selectedDistrictForPopup, setSelectedDistrictForPopup] = useState<DistrictData | null>(null);

  // Layer toggles and opacity
  const [showFloodHazard, setShowFloodHazard] = useState(true);
  const [showPermanentWater, setShowPermanentWater] = useState(false);
  const [showFlood, setShowFlood] = useState(false);
  const [floodHazardOpacity, setFloodHazardOpacity] = useState(0.7);
  const [permanentWaterOpacity, setPermanentWaterOpacity] = useState(0.7);
  const [floodOpacity, setFloodOpacity] = useState(0.7);

  // Commodity layers: default to selectedCommodities
  const [showRubber, setShowRubber] = useState(selectedCommodities.includes('rubber'));
  const [showPalm, setShowPalm] = useState(selectedCommodities.includes('palm'));
  const [showCocoa, setShowCocoa] = useState(selectedCommodities.includes('cocoa'));
  const [showCoffee, setShowCoffee] = useState(selectedCommodities.includes('coffee'));

  // Sync commodity toggles with selectedCommodities from props
  useEffect(() => {
    setShowRubber(selectedCommodities.includes('rubber'));
    setShowPalm(selectedCommodities.includes('palm'));
    setShowCocoa(selectedCommodities.includes('cocoa'));
    setShowCoffee(selectedCommodities.includes('coffee'));
  }, [selectedCommodities]);

  const [rubberOpacity, setRubberOpacity] = useState(0.7);
  const [palmOpacity, setPalmOpacity] = useState(0.7);
  const [cocoaOpacity, setCocoaOpacity] = useState(0.7);
  const [coffeeOpacity, setCoffeeOpacity] = useState(0.7);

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
        >
          <MapBoundsHandler selectedDistrict={selectedDistrict} />
          <TileLayer
            attribution={basemapLayers[basemap].attribution}
            url={basemapLayers[basemap].url}
          />

          {/* Flood Hazard Layer */}
          {showFloodHazard && (
            <TileLayer
              url={`http://localhost:8000/api/v1/gee/flood/tiles/flood_hazard/{z}/{x}/{y}?start_year=${dateRange[0]}&end_year=${dateRange[1]}`}
              opacity={floodHazardOpacity}
              attribution="Sentinel-1 GRD | Copernicus"
            />
          )}

          {/* Permanent Water Layer */}
          {showPermanentWater && (
            <TileLayer
              url={`http://localhost:8000/api/v1/gee/flood/tiles/permanent_water/{z}/{x}/{y}?start_year=${dateRange[0]}&end_year=${dateRange[1]}`}
              opacity={permanentWaterOpacity}
              attribution="Sentinel-1 GRD | Copernicus"
            />
          )}

          {/* Flood (year) Layer */}
          {showFlood && (
            <TileLayer
              url={`http://localhost:8000/api/v1/gee/flood/tiles/flood_${dateRange[1]}/{z}/{x}/{y}`}
              opacity={floodOpacity}
              attribution="Sentinel-1 GRD | Copernicus"
            />
          )}

          {/* Commodity Layers */}
          {showRubber && (
            <TileLayer
              url="http://localhost:8000/api/v1/gee/commodity/tiles/rubber/{z}/{x}/{y}"
              opacity={rubberOpacity}
              attribution="FDP Rubber"
            />
          )}
          {showPalm && (
            <TileLayer
              url="http://localhost:8000/api/v1/gee/commodity/tiles/palm/{z}/{x}/{y}"
              opacity={palmOpacity}
              attribution="FDP Palm Oil"
            />
          )}
          {showCocoa && (
            <TileLayer
              url="http://localhost:8000/api/v1/gee/commodity/tiles/cocoa/{z}/{x}/{y}"
              opacity={cocoaOpacity}
              attribution="FDP Cocoa"
            />
          )}
          {showCoffee && (
            <TileLayer
              url="http://localhost:8000/api/v1/gee/commodity/tiles/coffee/{z}/{x}/{y}"
              opacity={coffeeOpacity}
              attribution="FDP Coffee"
            />
          )}

          {/* Selected District Polygon */}
          {selectedDistrict && (() => {
            const geom = selectedDistrict.geometry;
            
            // Handle MultiPolygon
            if (geom && geom.type === 'MultiPolygon' && geom.coordinates) {
              return geom.coordinates.map((polygonCoords: any, idx: number) => {
                if (polygonCoords[0]) {
                  const coords = polygonCoords[0].map((c: any) => [c[1], c[0]]);
                  return (
                    <Polygon
                      key={`polygon-${idx}`}
                      positions={coords}
                      pathOptions={{
                        color: '#8B5C2A',
                        fillColor: '#D2B48C',
                        fillOpacity: 0.3,
                        weight: 2,
                      }}
                      eventHandlers={{
                        click: () => setSelectedDistrictForPopup(selectedDistrict),
                      }}
                      data-testid={`polygon-district-${selectedDistrict.gaul2_code}`}
                    >
                      <Popup>
                        <DistrictPopup district={selectedDistrict} onClose={() => {}} />
                      </Popup>
                    </Polygon>
                  );
                }
                return null;
              });
            }
            
            // Handle GeometryCollection
            if (geom && geom.type === 'GeometryCollection' && geom.geometries) {
              const poly = geom.geometries.find((g: any) => g.type === 'Polygon');
              if (poly && poly.coordinates && poly.coordinates[0]) {
                const coords = poly.coordinates[0].map((c: any) => [c[1], c[0]]);
                return (
                  <Polygon
                    positions={coords}
                    pathOptions={{
                      color: '#8B5C2A',
                      fillColor: '#D2B48C',
                      fillOpacity: 0.3,
                      weight: 2,
                    }}
                    eventHandlers={{
                      click: () => setSelectedDistrictForPopup(selectedDistrict),
                    }}
                    data-testid={`polygon-district-${selectedDistrict.gaul2_code}`}
                  >
                    <Popup>
                      <DistrictPopup district={selectedDistrict} onClose={() => {}} />
                    </Popup>
                  </Polygon>
                );
              }
            }
            
            // Handle direct Polygon type
            if (geom && geom.type === 'Polygon' && geom.coordinates && geom.coordinates[0]) {
              const coords = geom.coordinates[0].map((c: any) => [c[1], c[0]]);
              return (
                <Polygon
                  positions={coords}
                  pathOptions={{
                    color: '#8B5C2A',
                    fillColor: '#D2B48C',
                    fillOpacity: 0.3,
                    weight: 2,
                  }}
                  eventHandlers={{
                    click: () => setSelectedDistrictForPopup(selectedDistrict),
                  }}
                  data-testid={`polygon-district-${selectedDistrict.gaul2_code}`}
                >
                  <Popup>
                    <DistrictPopup district={selectedDistrict} onClose={() => {}} />
                  </Popup>
                </Polygon>
              );
            }
            
            return null;
          })()}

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
            {/* References Button */}
            <button
              className="bg-white/95 rounded-xl shadow-lg border px-4 py-2 min-w-[180px] max-w-[240px] mb-2 font-bold text-xs text-primary flex items-center gap-2 hover:bg-primary/10 transition"
              onClick={() => setShowReferences(true)}
              type="button"
            >
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" stroke="#4F46E5" strokeWidth="1.5" />
                <path
                  d="M8 12l2 2 4-4"
                  stroke="#4F46E5"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              References
            </button>

            {/* References Modal */}
            {showReferences && (
              <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/40">
                <div className="bg-white rounded-xl shadow-2xl border w-full max-w-2xl p-6 relative">
                  <button
                    className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 text-xl font-bold"
                    onClick={() => setShowReferences(false)}
                    aria-label="Close"
                  >
                    ×
                  </button>
                  <div className="font-bold text-lg text-primary mb-4">References</div>
                  <div className="space-y-6 text-xs">
                    <div>
                      <div className="font-semibold mb-1">
                        1. Source: Global Forest Watch (GFW) Primary Humid Tropical Forest
                      </div>
                      <div className="grid grid-cols-4 gap-2 border-b pb-2 mb-2">
                        <div className="font-medium">Classification Type</div>
                        <div>Binary</div>
                        <div className="font-medium">Classification</div>
                        <div>Primary Humid Tropical Forest</div>
                        <div className="font-medium">Attributes and Descriptions</div>
                        <div className="col-span-3">
                          Intact tropical forest ecosystems that have not been significantly altered by human
                          activities, characterized by high biodiversity, carbon storage, and essential ecosystem
                          functions.
                        </div>
                        <div className="font-medium">How Guidance Informed Proxy</div>
                        <div className="col-span-3">
                          Identified primary humid tropical forests based on continuous tree cover in tropical
                          regions, using remote sensing to detect undisturbed forest ecosystems. This dataset focuses
                          on areas with minimal human impact and intact ecosystems.
                        </div>
                        <div className="font-medium">Limitations of Proxy</div>
                        <div className="col-span-3">
                          Difficult to assess areas with minor human activities or forest degradation that does not
                          fully remove tree cover. May miss small-scale disturbances or secondary regrowth that
                          resembles primary forests.
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="font-semibold mb-1">
                        2. Source: EC JRC Global Map of Forest Cover 2020, V1.
                      </div>
                      <div className="grid grid-cols-4 gap-2 border-b pb-2 mb-2">
                        <div className="font-medium">Classification Type</div>
                        <div>Binary</div>
                        <div className="font-medium">Classification</div>
                        <div>Global Forest Cover</div>
                        <div className="font-medium">Attributes and Descriptions</div>
                        <div className="col-span-3">
                          A binary classification of forest (tree cover &gt;30%) and non-forest land cover, based on
                          satellite imagery from 2020. Provides a global perspective of tree cover distribution across
                          all types of forests.
                        </div>
                        <div className="font-medium">How Guidance Informed Proxy</div>
                        <div className="col-span-3">
                          Mapped forest cover globally using a simple threshold (tree cover &gt;30%) to distinguish
                          between forested and non-forested areas. Used as a baseline to identify overall forested
                          areas, not necessarily distinguishing forest types or management levels.
                        </div>
                        <div className="font-medium">Limitations of Proxy</div>
                        <div className="col-span-3">
                          Does not differentiate between forest types (e.g., primary, secondary, or plantations).
                          Simple thresholding can misclassify sparse forests or areas with canopy gaps. Provides no
                          information on forest management or ecosystem health.
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 mt-6">
                    <button
                      className="bg-primary text-white px-4 py-2 rounded shadow hover:bg-primary/90 text-xs font-semibold"
                      onClick={() => setShowReferences(false)}
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}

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

            {/* Flood & Commodity Layers */}
            <div className="bg-white/95 rounded-xl shadow-lg border px-4 py-3 min-w-[230px] max-w-[280px]">
              <div className="font-bold text-xs mb-2 text-primary flex items-center gap-2">
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                  <path
                    d="M3 17.25V21h3.75"
                    stroke="#4F46E5"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M21 6.75V3h-3.75"
                    stroke="#4F46E5"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M3 3l7.5 7.5M21 21l-7.5-7.5"
                    stroke="#4F46E5"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Flood & Commodity Layers
              </div>

              <div className="flex flex-col gap-3">
                {/* Flood Layers */}
                <label className="flex items-center gap-2 text-xs font-medium">
                  <input
                    type="checkbox"
                    checked={showFloodHazard}
                    onChange={(e) => setShowFloodHazard(e.target.checked)}
                  />
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded bg-pink-300 inline-block border" />
                    Flood Hazard Index
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={floodHazardOpacity}
                    onChange={(e) => setFloodHazardOpacity(Number(e.target.value))}
                    className="ml-auto"
                    style={{ width: 60 }}
                  />
                </label>

                <label className="flex items-center gap-2 text-xs font-medium">
                  <input
                    type="checkbox"
                    checked={showPermanentWater}
                    onChange={(e) => setShowPermanentWater(e.target.checked)}
                  />
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded bg-blue-500 inline-block border" />
                    Permanent Water
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={permanentWaterOpacity}
                    onChange={(e) => setPermanentWaterOpacity(Number(e.target.value))}
                    className="ml-auto"
                    style={{ width: 60 }}
                  />
                </label>

                <label className="flex items-center gap-2 text-xs font-medium">
                  <input
                    type="checkbox"
                    checked={showFlood}
                    onChange={(e) => setShowFlood(e.target.checked)}
                  />
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded bg-cyan-400 inline-block border" />
                    Flood (2023)
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={floodOpacity}
                    onChange={(e) => setFloodOpacity(Number(e.target.value))}
                    className="ml-auto"
                    style={{ width: 60 }}
                  />
                </label>

                {/* Commodity Layers */}
                <label className="flex items-center gap-2 text-xs font-medium">
                  <input
                    type="checkbox"
                    checked={showRubber}
                    onChange={(e) => setShowRubber(e.target.checked)}
                  />
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded bg-[#8B4513] inline-block border" />
                    Rubber
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={rubberOpacity}
                    onChange={(e) => setRubberOpacity(Number(e.target.value))}
                    className="ml-auto"
                    style={{ width: 60 }}
                  />
                </label>

                <label className="flex items-center gap-2 text-xs font-medium">
                  <input
                    type="checkbox"
                    checked={showPalm}
                    onChange={(e) => setShowPalm(e.target.checked)}
                  />
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded bg-[#228B22] inline-block border" />
                    Palm Oil
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={palmOpacity}
                    onChange={(e) => setPalmOpacity(Number(e.target.value))}
                    className="ml-auto"
                    style={{ width: 60 }}
                  />
                </label>

                <label className="flex items-center gap-2 text-xs font-medium">
                  <input
                    type="checkbox"
                    checked={showCocoa}
                    onChange={(e) => setShowCocoa(e.target.checked)}
                  />
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded bg-[#654321] inline-block border" />
                    Cocoa
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={cocoaOpacity}
                    onChange={(e) => setCocoaOpacity(Number(e.target.value))}
                    className="ml-auto"
                    style={{ width: 60 }}
                  />
                </label>

                <label className="flex items-center gap-2 text-xs font-medium">
                  <input
                    type="checkbox"
                    checked={showCoffee}
                    onChange={(e) => setShowCoffee(e.target.checked)}
                  />
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded bg-[#6F4E37] inline-block border" />
                    Coffee
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={coffeeOpacity}
                    onChange={(e) => setCoffeeOpacity(Number(e.target.value))}
                    className="ml-auto"
                    style={{ width: 60 }}
                  />
                </label>
              </div>
            </div>

            {/* Modern Legend - card style, icons, white dominant */}
            <div className="bg-white/95 rounded-xl shadow-lg border px-4 py-3 min-w-[230px] max-w-[280px] text-[11px]">
              <div className="font-bold mb-2 text-primary flex items-center gap-2">
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" stroke="#4F46E5" strokeWidth="1.5" />
                  <path
                    d="M8 12l2 2 4-4"
                    stroke="#4F46E5"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Legend
              </div>
              <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-[#8B5C2A] inline-block border" />
                  Upload Area
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-pink-300 inline-block border" />
                  Flood Hazard
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-blue-500 inline-block border" />
                  Permanent Water
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-cyan-400 inline-block border" />
                  Flood (2023)
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-red-500 inline-block border" />
                  Heavy
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-orange-500 inline-block border" />
                  Medium
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-yellow-500 inline-block border" />
                  Light
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-green-500 inline-block border" />
                  Safe
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-[#8B4513] inline-block border" />
                  Rubber
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-[#228B22] inline-block border" />
                  Palm Oil
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-[#654321] inline-block border" />
                  Cocoa
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-[#6F4E37] inline-block border" />
                  Coffee
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
