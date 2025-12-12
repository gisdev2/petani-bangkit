import { Layout } from "@/components/layout";
import { MapView } from "@/components/map-view";
import { ImpactSummary } from "@/components/impact-summary";
import { CostEstimator } from "@/components/cost-estimator";
import { MOCK_PLANTATIONS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { RefreshCw, Calendar, Upload } from "lucide-react";
import { UploadForm } from "@/components/upload-form";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";

export default function Home() {
  return (
    <Layout>
      <div className="space-y-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground tracking-tight">
              Impact Analysis Dashboard
            </h1>
            <p className="text-muted-foreground mt-2 text-lg">
              Real-time flood & landslide detection for Aceh & North Sumatra (Nov 25, 2025 Event)
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
             <Button variant="outline" size="lg" className="h-12 px-4 border-2 font-medium text-base gap-2 hover:bg-muted/50 transition-all shadow-sm">
                <Calendar className="size-5 text-muted-foreground" />
                Nov 25 - Dec 11, 2025
             </Button>
             <Button size="lg" className="h-12 px-6 font-semibold text-base gap-2 shadow-md hover:shadow-lg transition-all bg-emerald-700 hover:bg-emerald-800 text-white">
                <RefreshCw className="size-5" />
                Refresh Data
             </Button>
          </div>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Left Column: Map & Stats (Takes 3/4 space) */}
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
               <div className="p-4 border-b bg-muted/20 flex items-center justify-between">
                  <h2 className="text-lg font-heading font-semibold flex items-center gap-2">
                    <span className="w-2 h-6 bg-primary rounded-full"></span>
                    Spatial Visualization
                  </h2>
                  <span className="text-xs font-medium text-muted-foreground bg-background border px-2 py-1 rounded-full shadow-sm">
                    Source: Sentinel-1 SAR (10m Resolution)
                  </span>
               </div>
               <div className="p-0">
                 <MapView plantations={MOCK_PLANTATIONS} />
               </div>
            </div>

            {/* Summary Stats */}
            <ImpactSummary plantations={MOCK_PLANTATIONS} />

            {/* Cost Estimation */}
            <div className="pt-2">
              <CostEstimator plantations={MOCK_PLANTATIONS} />
            </div>
          </div>

          {/* Right Column: Upload & Actions (Takes 1/4 space) */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-card rounded-xl border shadow-sm p-5 sticky top-24">
               <UploadForm />
            </div>

            <div className="bg-blue-50/50 rounded-xl border border-blue-100 p-5">
              <h3 className="font-heading font-semibold text-blue-900 mb-2">Analysis Status</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                   <span className="text-muted-foreground">Last Update</span>
                   <span className="font-medium">2 mins ago</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                   <span className="text-muted-foreground">Processing</span>
                   <span className="font-medium text-green-600">Idle</span>
                </div>
                <div className="w-full h-1.5 bg-blue-100 rounded-full overflow-hidden">
                   <div className="w-full h-full bg-blue-500 rounded-full"></div>
                </div>
                <p className="text-xs text-blue-600/80 leading-relaxed">
                  System ready. Upload new coordinates to trigger instant Sentinel-1 change detection.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}
