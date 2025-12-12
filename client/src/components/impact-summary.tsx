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
    <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
      {/* Affected Area Card */}
      <Card className="border-l-2 border-l-red-500 shadow-sm">
        <div className="p-3">
          <div className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Affected Area</div>
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-bold text-foreground">{totalAffectedArea.toFixed(1)}</span>
            <span className="text-xs text-muted-foreground">/ {totalArea.toFixed(1)} Ha</span>
          </div>
          <div className="text-[10px] text-red-600 font-medium mt-1">
            {((totalAffectedArea / totalArea) * 100).toFixed(0)}% Damaged
          </div>
        </div>
      </Card>

      {/* Flood Detection */}
      <Card className="border-l-2 border-l-blue-500 shadow-sm">
        <div className="p-3">
           <div className="flex items-center justify-between mb-1">
              <div className="text-[10px] uppercase font-bold text-muted-foreground">Flood</div>
              <Droplets className="size-3 text-blue-500" />
           </div>
           <div className="text-lg font-bold">{floodCount} <span className="text-xs font-normal text-muted-foreground">Locs</span></div>
        </div>
      </Card>

      {/* Landslide Detection */}
      <Card className="border-l-2 border-l-amber-700 shadow-sm">
        <div className="p-3">
           <div className="flex items-center justify-between mb-1">
              <div className="text-[10px] uppercase font-bold text-muted-foreground">Landslide</div>
              <Mountain className="size-3 text-amber-700" />
           </div>
           <div className="text-lg font-bold">{landslideCount} <span className="text-xs font-normal text-muted-foreground">Locs</span></div>
        </div>
      </Card>

      {/* Heavy Severity */}
      <Card className="bg-red-50/50 border-red-100 shadow-sm col-span-2 md:col-span-1">
        <div className="p-3 flex items-center justify-between">
           <div>
             <div className="text-[10px] uppercase font-bold text-red-800/70">Critical</div>
             <div className="text-lg font-bold text-red-700">{heavyCount} <span className="text-xs font-normal text-red-600/70">Units</span></div>
           </div>
           <AlertTriangle className="size-5 text-red-500/50" />
        </div>
      </Card>
    </div>
  );
}
