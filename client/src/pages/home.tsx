import { Layout } from "@/components/layout";
import { MapView } from "@/components/map-view";
import { ImpactSummary } from "@/components/impact-summary";
import { CostEstimator } from "@/components/cost-estimator";
import { MOCK_PLANTATIONS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { RefreshCw, Calendar, Upload } from "lucide-react";
import { UploadForm } from "@/components/upload-form";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

export default function Home() {
  return (
    <Layout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground">Impact Analysis Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Real-time flood & landslide detection for Aceh & North Sumatra (Nov 25, 2025 Event)
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Calendar className="size-4" />
            Nov 25 - Dec 11, 2025
          </Button>
          <Button size="sm" className="gap-2">
            <RefreshCw className="size-4" />
            Refresh Data
          </Button>
          
          <Dialog>
            <DialogTrigger asChild>
              <Button size="sm" variant="secondary" className="gap-2">
                <Upload className="size-4" />
                Upload New Data
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] p-0 border-0 bg-transparent shadow-none">
               <UploadForm />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="space-y-6">
        {/* Map Section */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-heading font-semibold">Spatial Visualization</h2>
            <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">Source: Sentinel-1 SAR</span>
          </div>
          <MapView plantations={MOCK_PLANTATIONS} />
        </div>

        {/* Summary Stats */}
        <ImpactSummary plantations={MOCK_PLANTATIONS} />

        {/* Cost Estimation */}
        <div className="space-y-2 pt-4">
          <h2 className="text-xl font-heading font-semibold">Recovery Planning</h2>
          <CostEstimator plantations={MOCK_PLANTATIONS} />
        </div>
      </div>
    </Layout>
  );
}
