import { Layout } from "@/components/layout";
import { MapView } from "@/components/map-view";
import { ImpactSummary } from "@/components/impact-summary";
import { CostEstimator } from "@/components/cost-estimator";
import { DonationTracker } from "@/components/donation-tracker";
import { MOCK_PLANTATIONS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { RefreshCw, Calendar, PlayCircle } from "lucide-react";
import { UploadForm } from "@/components/upload-form";
import videoThumbnail from "@assets/generated_images/field_activity_humanitarian_aid_distribution_in_aceh_indonesia.png";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function Home() {
  const videos = [
    { title: "Drone Survey: Aceh Tengah", duration: "2:15", date: "Dec 10" },
    { title: "Aid Distribution", duration: "3:40", date: "Dec 08" },
  ];

  return (
    <Layout>
      <div className="grid grid-cols-12 gap-3 h-full">
        
        {/* LEFT PANEL: Controls & Stats (20%) */}
        <div className="col-span-12 md:col-span-3 lg:col-span-2 flex flex-col gap-3 h-full overflow-hidden">
           {/* Actions */}
           <div className="grid grid-cols-2 gap-2 shrink-0">
             <Button variant="outline" size="sm" className="h-8 text-xs gap-1 border-dashed">
                <Calendar className="size-3" />
                Nov 25-Dec 11
             </Button>
             <Button variant="outline" size="sm" className="h-8 text-xs gap-1">
                <RefreshCw className="size-3" />
                Refresh
             </Button>
           </div>

           {/* Upload (Compact) */}
           <div className="shrink-0">
             <UploadForm />
           </div>

           {/* Impact Stats (Vertical Scroll if needed) */}
           <ScrollArea className="flex-1 pr-2">
             <div className="space-y-3">
               <ImpactSummary plantations={MOCK_PLANTATIONS} />
             </div>
           </ScrollArea>
        </div>

        {/* CENTER PANEL: Map (50%) */}
        <div className="col-span-12 md:col-span-6 lg:col-span-7 h-full flex flex-col gap-3 overflow-hidden">
          <div className="flex-1 bg-card rounded-lg border shadow-sm overflow-hidden relative">
             <div className="absolute top-3 left-3 z-[400] bg-background/90 backdrop-blur px-2 py-1 rounded text-xs font-semibold shadow border">
               Spatial Visualization (Sentinel-1)
             </div>
             <div className="h-full w-full">
                {/* MapView needs to handle 100% height internally now */}
                <MapView plantations={MOCK_PLANTATIONS} />
             </div>
          </div>
        </div>

        {/* RIGHT PANEL: Recovery & Donation (30%) */}
        <div className="col-span-12 md:col-span-3 lg:col-span-3 flex flex-col gap-3 h-full overflow-hidden">
           {/* Donation - High Priority */}
           <div className="shrink-0">
             <DonationTracker />
           </div>

           {/* Cost Estimator - Scrollable */}
           <div className="flex-1 min-h-0 bg-card rounded-lg border shadow-sm overflow-hidden flex flex-col">
             <ScrollArea className="flex-1">
                <CostEstimator plantations={MOCK_PLANTATIONS} />
             </ScrollArea>
           </div>

           {/* Videos - Compact */}
           <Card className="shrink-0 border shadow-sm bg-muted/20">
              <CardContent className="p-2">
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {videos.map((video, idx) => (
                    <div key={idx} className="flex gap-2 items-center min-w-[180px] bg-background p-1.5 rounded border cursor-pointer hover:border-primary transition-colors">
                      <div className="w-10 h-10 rounded bg-muted flex-shrink-0 relative overflow-hidden">
                        <img src={videoThumbnail} alt="Thumb" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col overflow-hidden">
                         <span className="text-[10px] font-medium truncate">{video.title}</span>
                         <span className="text-[9px] text-muted-foreground">{video.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
           </Card>
        </div>

      </div>
    </Layout>
  );
}
