import { X, MapPin, TrendingUp, AlertTriangle, Loader2, Sprout } from 'lucide-react';
import { DistrictData } from '@/lib/geojson-utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DistrictStats } from '@/lib/types';

interface DistrictDetailPanelProps {
  district: DistrictData;
  stats?: DistrictStats | null;
  loading?: boolean;
  onToggle: () => void;
}

interface StatItem {
  label: string;
  value: number;
  unit: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

export function DistrictDetailPanel({ district, stats, loading, onToggle }: DistrictDetailPanelProps) {
  const areaHa = stats?.districtAreaHa ?? 0;
  const floodHa = stats?.floodAreaHa ?? 0;
  const landslideHa = stats?.landslideAreaHa ?? 0;
  const cocoaHa = stats?.cocoaAreaHa ?? 0;
  const cocoaFloodHa = stats?.cocoaFloodAreaHa ?? 0;
  const coffeeFloodHa = stats?.coffeeFloodAreaHa ?? 0;
  const cocoaLandslideHa = stats?.cocoaLandslideAreaHa ?? 0;
  const coffeeLandslideHa = stats?.coffeeLandslideAreaHa ?? 0;

  const stats_items: StatItem[] = [
    {
      label: 'District Area',
      value: Math.round(areaHa * 100) / 100,
      unit: 'Ha',
      description: 'Total administrative area of the district calculated from GAUL 2024 boundaries',
      icon: <MapPin className="size-5" />,
      color: 'from-blue-500/10 to-blue-600/5',
    },
    {
      label: 'Flood Impact Area',
      value: Math.round(floodHa * 100) / 100,
      unit: 'Ha',
      description: 'Estimated area affected by flood events detected using Sentinel-1 SAR imagery analysis',
      icon: <TrendingUp className="size-5" />,
      color: 'from-red-500/10 to-red-600/5',
    },
    {
      label: 'Landslide Risk Area',
      value: Math.round(landslideHa * 100) / 100,
      unit: 'Ha',
      description: 'Areas identified with significant landslide vulnerability based on topographic and rainfall analysis',
      icon: <AlertTriangle className="size-5" />,
      color: 'from-orange-500/10 to-orange-600/5',
    },
    {
      label: 'Cocoa Plantation Area',
      value: Math.round(cocoaHa * 100) / 100,
      unit: 'Ha',
      description: 'Total cocoa plantation area detected from satellite imagery analysis',
      icon: <Sprout className="size-5" />,
      color: 'from-amber-700/10 to-amber-800/5',
    },
  ];

  const impact_items = [
    {
      label: 'Flooded Cocoa Area',
      value: Math.round(cocoaFloodHa * 100) / 100,
      unit: 'Ha',
      description: 'Area of cocoa plantations directly affected by flood waters',
      icon: <Sprout className="size-5 text-red-500" />,
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      textColor: 'text-red-700',
    },
    {
      label: 'Flooded Coffee Area',
      value: Math.round(coffeeFloodHa * 100) / 100,
      unit: 'Ha',
      description: 'Area of coffee plantations directly affected by flood waters',
      icon: <Sprout className="size-5 text-red-500" />,
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      textColor: 'text-red-700',
    },
    {
      label: 'Landslide Cocoa Area',
      value: Math.round(cocoaLandslideHa * 100) / 100,
      unit: 'Ha',
      description: 'Area of cocoa plantations in high landslide risk zones',
      icon: <AlertTriangle className="size-5 text-orange-600" />,
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      textColor: 'text-orange-700',
    },
    {
      label: 'Landslide Coffee Area',
      value: Math.round(coffeeLandslideHa * 100) / 100,
      unit: 'Ha',
      description: 'Area of coffee plantations in high landslide risk zones',
      icon: <AlertTriangle className="size-5 text-orange-600" />,
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      textColor: 'text-orange-700',
    },
  ];



  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-background to-muted/30 border-l">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur-sm p-6 flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[11px] font-semibold uppercase tracking-wide mb-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            District Analysis
          </div>
          <h2 className="text-2xl font-heading font-bold text-foreground leading-tight">
            {district.gaul2_name}
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            {district.gaul1_name} Province
          </p>
        </div>
        <button
          onClick={onToggle}
          className="inline-flex h-10 items-center gap-2 justify-center rounded-lg bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground transition-all flex-shrink-0 px-3 font-medium text-sm"
          aria-label="Hide panel"
        >
          <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Hide
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="p-6 space-y-6">
          {/* Key Statistics */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Key Metrics
            </h3>
            {loading ? (
              <div className="flex flex-col items-center justify-center py-8 gap-2">
                <Loader2 className="size-8 animate-spin text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Computing area statistics...</p>
              </div>
            ) : (
              <div className="grid gap-3">
                {stats_items.map((stat, idx) => (
                  <div
                    key={idx}
                    className={`bg-gradient-to-br ${stat.color} rounded-lg p-4 border border-border/50 hover:border-border transition-all`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="text-muted-foreground">{stat.icon}</div>
                          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                            {stat.label}
                          </p>
                        </div>
                        <div className="flex items-baseline gap-1 mb-2">
                          <span className="text-2xl font-bold text-foreground">
                            {stat.value.toLocaleString('en-US', { maximumFractionDigits: 1 })}
                          </span>
                          <span className="text-sm font-medium text-muted-foreground">{stat.unit}</span>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {stat.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Impact Statistics */}
          {!loading && (
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Impact Analysis
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {impact_items.map((item, idx) => (
                  <div
                    key={idx}
                    className={`${item.bgColor} rounded-lg p-4 border ${item.borderColor} transition-all`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <div className={item.textColor}>{item.icon}</div>
                          <p className={`text-xs font-bold uppercase tracking-wide ${item.textColor}`}>
                            {item.label}
                          </p>
                        </div>
                        <div className="flex items-baseline gap-1 mb-2">
                          <span className={`text-2xl font-bold ${item.textColor}`}>
                            {item.value.toLocaleString('en-US', { maximumFractionDigits: 1 })}
                          </span>
                          <span className={`text-sm font-medium ${item.textColor} opacity-80`}>{item.unit}</span>
                        </div>
                        <p className={`text-xs ${item.textColor} opacity-80 leading-relaxed`}>
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}



          {/* Data Information */}
          <div className="space-y-3 border-t pt-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Data Sources & Methods
            </h3>
            <div className="space-y-2">
              <div className="rounded-lg border bg-card/50 p-3">
                <p className="text-xs font-semibold text-foreground mb-1">
                  Administrative Boundaries
                </p>
                <p className="text-xs text-muted-foreground">
                  GAUL 2024 L2 (Global Administrative Unit Layers) - High precision district-level spatial data
                </p>
              </div>
              <div className="rounded-lg border bg-card/50 p-3">
                <p className="text-xs font-semibold text-foreground mb-1">
                  Flood Detection
                </p>
                <p className="text-xs text-muted-foreground">
                  Sentinel-1 SAR imagery with Machine Learning-based water classification (Nov 2025 event)
                </p>
              </div>
              <div className="rounded-lg border bg-card/50 p-3">
                <p className="text-xs font-semibold text-foreground mb-1">
                  Landslide Assessment
                </p>
                <p className="text-xs text-muted-foreground">
                  Multi-criteria analysis combining slope, rainfall, soil type, and NDVI variables
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
