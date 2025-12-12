import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plantation } from "@/lib/types";
import { Droplets, Mountain, AlertTriangle, CheckCircle } from "lucide-react";

interface ImpactSummaryProps {
  plantations: Plantation[];
}

export function ImpactSummary({ plantations }: ImpactSummaryProps) {
  const totalArea = plantations.reduce((acc, p) => acc + p.areaHa, 0);
  const affected = plantations.filter(p => p.impact && p.impact.severity !== 'none');
  const totalAffectedArea = affected.reduce((acc, p) => acc + (p.impact?.affectedAreaHa || 0), 0);
  
  const floodCount = plantations.filter(p => p.impact?.isFlooded).length;
  const landslideCount = plantations.filter(p => p.impact?.isLandslide).length;
  const heavyCount = plantations.filter(p => p.impact?.severity === 'high').length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Affected Area Card */}
      <Card className="border-l-4 border-l-red-500 shadow-sm">
        <div className="p-4">
          <div className="text-xs uppercase font-bold text-muted-foreground mb-1">Affected Area</div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-foreground">{totalAffectedArea.toFixed(1)}</span>
            <span className="text-sm text-muted-foreground">/ {totalArea.toFixed(1)} Ha</span>
          </div>
          <div className="text-xs text-red-600 font-medium mt-1">
            {((totalAffectedArea / totalArea) * 100).toFixed(0)}% Damaged
          </div>
        </div>
      </Card>

      {/* Flood Detection */}
      <Card className="border-l-4 border-l-blue-500 shadow-sm">
        <div className="p-4">
           <div className="flex items-center justify-between mb-1">
              <div className="text-xs uppercase font-bold text-muted-foreground">Flood Detected</div>
              <Droplets className="size-4 text-blue-500" />
           </div>
           <div className="text-2xl font-bold">{floodCount} <span className="text-sm font-normal text-muted-foreground">Locations</span></div>
           <div className="text-xs text-muted-foreground mt-1">Sentinel-1 Analysis</div>
        </div>
      </Card>

      {/* Landslide Detection */}
      <Card className="border-l-4 border-l-amber-700 shadow-sm">
        <div className="p-4">
           <div className="flex items-center justify-between mb-1">
              <div className="text-xs uppercase font-bold text-muted-foreground">Landslide Risk</div>
              <Mountain className="size-4 text-amber-700" />
           </div>
           <div className="text-2xl font-bold">{landslideCount} <span className="text-sm font-normal text-muted-foreground">Locations</span></div>
           <div className="text-xs text-muted-foreground mt-1">Slope Analysis</div>
        </div>
      </Card>

      {/* Heavy Severity */}
      <Card className="bg-red-50/50 border-red-100 shadow-sm">
        <div className="p-4 flex items-center justify-between">
           <div>
             <div className="text-xs uppercase font-bold text-red-800/70">Critical Condition</div>
             <div className="text-2xl font-bold text-red-700">{heavyCount} <span className="text-sm font-normal text-red-600/70">Units</span></div>
           </div>
           <AlertTriangle className="size-8 text-red-500/30" />
        </div>
      </Card>
    </div>
  );
}
