import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Plantation } from "@/lib/types";
import { AlertTriangle, Droplets, Mountain, CheckCircle } from "lucide-react";

interface ImpactSummaryProps {
  plantations: Plantation[];
}

export function ImpactSummary({ plantations }: ImpactSummaryProps) {
  const totalArea = plantations.reduce((acc, p) => acc + p.areaHa, 0);
  const affected = plantations.filter(p => p.impact && p.impact.severity !== 'none');
  const totalAffectedArea = affected.reduce((acc, p) => acc + (p.impact?.affectedAreaHa || 0), 0);
  
  const highImpact = plantations.filter(p => p.impact?.severity === 'high').length;
  const mediumImpact = plantations.filter(p => p.impact?.severity === 'medium').length;
  const lowImpact = plantations.filter(p => p.impact?.severity === 'low').length;
  
  const floodCount = plantations.filter(p => p.impact?.isFlooded).length;
  const landslideCount = plantations.filter(p => p.impact?.isLandslide).length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="border-l-4 border-l-red-500">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Affected Area</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalAffectedArea.toFixed(1)} <span className="text-sm font-normal text-muted-foreground">/ {totalArea.toFixed(1)} Ha</span></div>
          <p className="text-xs text-muted-foreground mt-1">
            {((totalAffectedArea / totalArea) * 100).toFixed(0)}% of total monitored land
          </p>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-blue-500">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Flood Detection</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2">
            <Droplets className="size-5 text-blue-500" />
            <div className="text-2xl font-bold">{floodCount} <span className="text-sm font-normal text-muted-foreground">Locations</span></div>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Detected via Sentinel-1 SAR
          </p>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-amber-700">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Landslide Risk</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2">
            <Mountain className="size-5 text-amber-700" />
            <div className="text-2xl font-bold">{landslideCount} <span className="text-sm font-normal text-muted-foreground">Locations</span></div>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Slope & terrain change analysis
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Severity Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end gap-2 text-xs h-10 mt-1">
            {highImpact > 0 && (
              <div 
                className="bg-red-500 text-white flex items-center justify-center rounded-sm" 
                style={{ width: `${(highImpact / plantations.length) * 100}%`, height: '100%' }}
              >
                {highImpact}
              </div>
            )}
            {mediumImpact > 0 && (
              <div 
                className="bg-orange-500 text-white flex items-center justify-center rounded-sm" 
                style={{ width: `${(mediumImpact / plantations.length) * 100}%`, height: '80%' }}
              >
                {mediumImpact}
              </div>
            )}
            {lowImpact > 0 && (
              <div 
                className="bg-yellow-500 text-white flex items-center justify-center rounded-sm" 
                style={{ width: `${(lowImpact / plantations.length) * 100}%`, height: '60%' }}
              >
                {lowImpact}
              </div>
            )}
            {(plantations.length - affected.length) > 0 && (
              <div 
                className="bg-green-500 text-white flex items-center justify-center rounded-sm" 
                style={{ width: `${((plantations.length - affected.length) / plantations.length) * 100}%`, height: '40%' }}
              >
                {plantations.length - affected.length}
              </div>
            )}
          </div>
          <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
            <span>Heavy</span>
            <span>Med</span>
            <span>Light</span>
            <span>Safe</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
