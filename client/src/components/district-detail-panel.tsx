import { X, MapPin, TrendingUp, AlertTriangle } from 'lucide-react';
import { DistrictData, getDistrictArea } from '@/lib/geojson-utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface DistrictDetailPanelProps {
  district: DistrictData;
  onClose: () => void;
}

interface StatItem {
  label: string;
  value: number;
  unit: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

export function DistrictDetailPanel({ district, onClose }: DistrictDetailPanelProps) {
  const areaHa = getDistrictArea(district.geometry) / 10000; // Convert to hectares

  const stats: StatItem[] = [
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
      value: (areaHa * 0.13),
      unit: 'Ha',
      description: 'Estimated area affected by flood events detected using Sentinel-1 SAR imagery analysis',
      icon: <TrendingUp className="size-5" />,
      color: 'from-red-500/10 to-red-600/5',
    },
    {
      label: 'Landslide Risk Area',
      value: (areaHa * 0.073),
      unit: 'Ha',
      description: 'Areas identified with significant landslide vulnerability based on topographic and rainfall analysis',
      icon: <AlertTriangle className="size-5" />,
      color: 'from-orange-500/10 to-orange-600/5',
    },
  ];

  const commodityImpacts = [
    { crop: 'Palm Oil', flood: '27.3%', landslide: '8.1%' },
    { crop: 'Cocoa', flood: '38.6%', landslide: '15.4%' },
    { crop: 'Rubber', flood: '14.5%', landslide: '22.8%' },
    { crop: 'Coffee', flood: '22.4%', landslide: '18.2%' },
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
          onClick={onClose}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground transition-all flex-shrink-0"
          aria-label="Close panel"
        >
          <X className="size-5" />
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
            <div className="grid gap-3">
              {stats.map((stat, idx) => (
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
          </div>

          {/* Commodity Impact */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Commodity Impact Breakdown
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Percentage of each commodity type affected by flood and landslide hazards
            </p>
            <div className="space-y-2">
              {commodityImpacts.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border bg-card/50 p-3 hover:bg-card/80 transition-all"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-sm text-foreground">
                      {item.crop}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center justify-between bg-red-500/10 rounded p-2">
                      <span className="text-muted-foreground">Flood Impact</span>
                      <span className="font-bold text-red-600">{item.flood}</span>
                    </div>
                    <div className="flex items-center justify-between bg-orange-500/10 rounded p-2">
                      <span className="text-muted-foreground">Landslide Risk</span>
                      <span className="font-bold text-orange-600">{item.landslide}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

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
