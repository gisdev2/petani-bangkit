import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, FileUp, MapPin, Loader2, Plus } from "lucide-react";
import { useState, useRef } from "react";



interface UploadFormProps {
  onGeojsonUpload?: (payload: { geojson: any; dateRange: [number, number]; commodities: string[] }) => void;
  loading?: boolean;
}

export function UploadForm({ onGeojsonUpload, loading }: UploadFormProps) {
  const [fileName, setFileName] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  // Date range (2021-2025)
  const [dateRange, setDateRange] = useState<[number, number]>([2021, 2025]);
  // Commodity selection
  const [commodities, setCommodities] = useState<string[]>([]);
  // Datasource selection
  const [datasource, setDatasource] = useState<'fdp' | 'local'>('fdp');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
  };

  const handleCommodityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCommodities((prev) =>
      e.target.checked ? [...prev, value] : prev.filter((c) => c !== value)
    );
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>, idx: 0 | 1) => {
    const val = parseInt(e.target.value, 10);
    setDateRange((prev) => idx === 0 ? [val, prev[1]] : [prev[0], val]);
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    const file = fileInputRef.current?.files?.[0];
    if (file) {
      const text = await file.text();
      try {
        const geojson = JSON.parse(text);
        // POST geometry to backend to set session boundary
        let geometry = geojson;
        // If FeatureCollection, extract geometry from first feature
        if (geojson.type === 'FeatureCollection' && geojson.features?.length > 0) {
          geometry = geojson.features[0].geometry;
        } else if (geojson.type === 'Feature') {
          geometry = geojson.geometry;
        }
        await fetch('http://localhost:8000/api/v1/gee/flood/bbox/set', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ geometry })
        });
        onGeojsonUpload?.({ geojson, dateRange, commodities });
      } catch {
        alert("Invalid GeoJSON file");
      }
    } else {
      alert("Please upload a GeoJSON file");
    }
  };

  return (
    <Card className="border-none shadow-sm bg-card/50 backdrop-blur-sm">
      <CardContent className="p-4">
        <form onSubmit={handleUpload} className="flex flex-col md:flex-row items-end md:items-center gap-4">
          {/* Datasource Dropdown */}
          <div className="flex flex-col gap-1 w-full md:w-auto md:mr-4">
            <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
              Datasource
            </Label>
            <select
              className="border rounded px-2 py-1 text-xs"
              value={datasource}
              onChange={e => setDatasource(e.target.value === 'local' ? 'local' : 'fdp')}
              disabled={loading}
            >
              <option value="fdp">Forest Data Partnership</option>
              <option value="local">Local SustainIT</option>
            </select>
          </div>
          {/* File Upload Section */}
          <div className="flex-1 w-full md:w-auto">
            <Label htmlFor="file-upload" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
              1. Upload Spatial Data
            </Label>
            <div className="relative group">
              <Input 
                id="file-upload" 
                type="file" 
                accept=".geojson,application/geo+json,application/json"
                className="opacity-0 absolute inset-0 w-full h-full cursor-pointer z-10" 
                ref={fileInputRef}
                onChange={handleFileChange}
                disabled={loading}
              />
              <div className="flex items-center gap-3 px-3 py-2 bg-background border rounded-md group-hover:border-primary/50 transition-colors h-10">
                <div className="bg-primary/10 p-1 rounded">
                  <FileUp className="size-4 text-primary" />
                </div>
                <span className="text-sm text-muted-foreground truncate">{fileName || "Choose KML/GeoJSON..."}</span>
              </div>
            </div>
          </div>

          {/* Removed 'OR' text as requested */}

          {/* Date Range Section */}
          <div className="flex flex-col gap-1 w-full md:w-auto md:ml-4">
            <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
              Date Range (2021-2025)
            </Label>
            <div className="flex gap-2 items-center">
              <Input type="number" min={2021} max={2025} value={dateRange[0]} onChange={e => handleDateChange(e, 0)} className="w-20" disabled={loading} />
              <span className="mx-1">to</span>
              <Input type="number" min={2021} max={2025} value={dateRange[1]} onChange={e => handleDateChange(e, 1)} className="w-20" disabled={loading} />
            </div>
          </div>

          {/* Commodity Section - only show if Forest Data Partnership selected */}
          {datasource === 'fdp' && (
            <div className="flex flex-col gap-1 w-full md:w-auto md:ml-4">
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
                Commodity
              </Label>
              <div className="flex gap-2 flex-wrap">
                {['rubber','palm','cocoa','coffee'].map((c) => (
                  <label key={c} className="flex items-center gap-1 text-xs font-medium">
                    <input type="checkbox" value={c} checked={commodities.includes(c)} onChange={handleCommodityChange} disabled={loading} />
                    <span className="capitalize">{c}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Action Button */}
          <div className="w-full md:w-auto pt-6">
            <Button type="submit" size="default" className="w-full md:w-auto h-10 font-semibold shadow-sm bg-primary hover:bg-primary/90 min-w-[140px]" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Plus className="mr-2 size-4" />
                  Add Data
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
