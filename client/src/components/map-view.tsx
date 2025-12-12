import { MapContainer, TileLayer, Polygon, Popup, Marker } from 'react-leaflet';
import { Plantation } from '@/lib/types';
import { generatePolygon } from '@/lib/mock-data';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useEffect } from 'react';

// Fix for default marker icon in Leaflet with Webpack/Vite
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapViewProps {
  plantations: Plantation[];
  center?: [number, number];
  zoom?: number;
}

const SEVERITY_COLORS = {
  high: '#ef4444', // Red-500
  medium: '#f97316', // Orange-500
  low: '#eab308', // Yellow-500
  none: '#22c55e', // Green-500
};

export function MapView({ plantations, center = [4.65, 96.85], zoom = 11 }: MapViewProps) {
  return (
    <div className="min-h-[300px] h-[50vh] md:h-[500px] w-full rounded-lg overflow-hidden border shadow-sm relative z-0">
      <MapContainer 
        center={center} 
        zoom={zoom} 
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />
        
        {plantations.map((p) => {
          const polyCoords = p.polygon || generatePolygon(p.coordinates);
          const color = p.impact ? SEVERITY_COLORS[p.impact.severity] : '#94a3b8';
          
          return (
            <Polygon 
              key={p.id} 
              positions={polyCoords}
              pathOptions={{ 
                color: color, 
                fillColor: color, 
                fillOpacity: 0.2,
                weight: 2
              }}
            >
              <Popup>
                <div className="p-2 min-w-[200px]">
                  <h3 className="font-heading font-bold text-lg mb-1">{p.name}</h3>
                  <div className="text-sm space-y-1 text-muted-foreground">
                    <p><span className="font-medium text-foreground">Owner:</span> {p.owner}</p>
                    <p><span className="font-medium text-foreground">Type:</span> {p.cropType}</p>
                    <p><span className="font-medium text-foreground">Area:</span> {p.areaHa} Ha</p>
                    <div className="mt-2 pt-2 border-t">
                      <p className="flex items-center justify-between">
                        <span className="font-medium text-foreground">Impact:</span>
                        <span className={`px-2 py-0.5 rounded text-xs font-bold text-white capitalize`} style={{ backgroundColor: color }}>
                          {p.impact?.severity || 'Unknown'}
                        </span>
                      </p>
                      {p.impact?.isFlooded && <p className="text-xs text-blue-600 mt-1 flex items-center gap-1">💧 Flood Detected</p>}
                      {p.impact?.isLandslide && <p className="text-xs text-amber-700 mt-1 flex items-center gap-1">⛰️ Landslide Risk</p>}
                    </div>
                  </div>
                </div>
              </Popup>
            </Polygon>
          );
        })}
      </MapContainer>
      
      {/* Legend */}
      <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur p-3 rounded-md shadow-md border text-xs z-[1000]">
        <h4 className="font-bold mb-2">Impact Severity</h4>
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500"></span>
            <span>Heavy Damage</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-orange-500"></span>
            <span>Medium Damage</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
            <span>Light Damage</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
            <span>No Impact</span>
          </div>
        </div>
      </div>
    </div>
  );
}
