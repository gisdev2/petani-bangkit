import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { MapPin, Loader2, Check } from "lucide-react";
import { useState, useMemo } from "react";
import { DistrictData, getProvinces, getDistrictsByProvince, parseGeoJSON } from "@/lib/geojson-utils";

interface UploadFormProps {
  onDistrictSelect?: (payload: { district: DistrictData; geojson: any }) => void;
  geojsonData?: any;
  loading?: boolean;
}

export function UploadForm({ onDistrictSelect, geojsonData, loading }: UploadFormProps) {
  const [selectedProvince, setSelectedProvince] = useState<string>("");
  const [selectedDistrict, setSelectedDistrict] = useState<number>(0);

  const districts = useMemo(() => {
    if (!geojsonData) return [];
    return parseGeoJSON(geojsonData);
  }, [geojsonData]);

  const provinces = useMemo(() => {
    return getProvinces(districts);
  }, [districts]);

  const districtOptions = useMemo(() => {
    if (!selectedProvince) return [];
    return getDistrictsByProvince(districts, selectedProvince);
  }, [selectedProvince, districts]);

  const handleApply = () => {
    if (!selectedDistrict || !selectedProvince) {
      alert("Please select both Province and District");
      return;
    }

    const district = districts.find((d) => d.gaul2_code === selectedDistrict);
    if (district) {
      onDistrictSelect?.({ district, geojson: geojsonData });
    }
  };

  const hasSelections = selectedProvince && selectedDistrict > 0;

  return (
    <Card className="border-none shadow-sm bg-card/50 backdrop-blur-sm">
      <CardContent className="p-4">
        <div className="flex flex-col md:flex-row items-end md:items-center gap-4">
          {/* Province Selector */}
          <div className="flex flex-col gap-1 w-full md:w-auto">
            <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
              Province
            </Label>
            <select
              className="border rounded px-3 py-2 text-sm bg-background"
              value={selectedProvince}
              onChange={(e) => {
                setSelectedProvince(e.target.value);
                setSelectedDistrict(0);
              }}
              disabled={loading || provinces.length === 0}
              data-testid="select-province"
            >
              <option value="">Select a Province</option>
              {provinces.map((p) => (
                <option key={p.code} value={p.name}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          {/* District Selector */}
          <div className="flex flex-col gap-1 w-full md:w-auto">
            <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
              District
            </Label>
            <select
              className="border rounded px-3 py-2 text-sm bg-background"
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(Number(e.target.value))}
              disabled={loading || districtOptions.length === 0}
              data-testid="select-district"
            >
              <option value="0">Select a District</option>
              {districtOptions.map((d) => (
                <option key={d.code} value={d.code}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          {/* Apply Button */}
          <div className="w-full md:w-auto pt-6">
            <Button
              onClick={handleApply}
              size="default"
              className="w-full md:w-auto h-10 font-semibold shadow-sm bg-primary hover:bg-primary/90 min-w-[140px]"
              disabled={loading || !hasSelections}
              data-testid="button-apply"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Check className="mr-2 size-4" />
                  Apply
                </>
              )}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
