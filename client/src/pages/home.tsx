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

export default function Home() {
  const videos = [
    { title: "Drone Survey: Aceh Tengah", duration: "2:15", date: "Dec 10, 2025" },
    { title: "Aid Distribution: Bener Meriah", duration: "3:40", date: "Dec 08, 2025" },
    { title: "Community Meeting: Gayo Lues", duration: "1:55", date: "Dec 05, 2025" },
  ];

  return (
    <Layout>
      <div className="space-y-8 pb-10">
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
             <Button variant="outline" size="lg" className="h-10 px-4 border shadow-sm font-medium text-sm gap-2 bg-background hover:bg-muted/50 transition-all w-full md:w-auto">
                <Calendar className="size-4 text-muted-foreground" />
                Nov 25 - Dec 11, 2025
             </Button>
             <Button size="lg" variant="outline" className="h-10 px-4 font-medium text-sm gap-2 shadow-sm bg-background hover:bg-muted/50 text-foreground border w-full md:w-auto">
                <RefreshCw className="size-4" />
                Refresh Data
             </Button>
          </div>
        </div>

        <div className="space-y-6">
          
          {/* Input Section */}
          <section>
             <UploadForm />
          </section>

          {/* Map Section */}
          <section className="bg-card rounded-xl border shadow-sm overflow-hidden">
             <div className="p-4 border-b bg-muted/20 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <h2 className="text-lg font-heading font-semibold flex items-center gap-2">
                  <span className="w-2 h-6 bg-primary rounded-full"></span>
                  Spatial Visualization
                </h2>
                <div className="flex items-center gap-4">
                  <span className="text-xs font-medium text-muted-foreground bg-background border px-2 py-1 rounded-full shadow-sm whitespace-nowrap">
                    Source: Sentinel-1 SAR (10m Resolution)
                  </span>
                </div>
             </div>
             <div className="p-0">
               <MapView plantations={MOCK_PLANTATIONS} />
             </div>
          </section>

          {/* Summary Stats */}
          <section>
            <ImpactSummary plantations={MOCK_PLANTATIONS} />
          </section>

          {/* Recovery & Donation Grid */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
               <CostEstimator plantations={MOCK_PLANTATIONS} />
            </div>
            <div className="lg:col-span-1 space-y-6">
               <DonationTracker />
               
               {/* Field Activity Documentation */}
               <Card className="border shadow-sm">
                  <CardHeader className="pb-3 bg-muted/20">
                    <CardTitle className="text-base font-semibold flex items-center gap-2">
                       <PlayCircle className="size-4 text-primary" />
                       Field Activity Logs
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="divide-y">
                      {videos.map((video, idx) => (
                        <div key={idx} className="flex gap-3 p-3 hover:bg-muted/50 transition-colors cursor-pointer group">
                          <div className="w-24 h-16 rounded overflow-hidden bg-muted flex-shrink-0 relative">
                            <img src={videoThumbnail} alt="Thumbnail" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                            <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
                               <PlayCircle className="size-6 text-white opacity-90 shadow-sm" />
                            </div>
                          </div>
                          <div className="flex flex-col justify-center">
                             <h4 className="text-sm font-medium leading-tight group-hover:text-primary transition-colors">{video.title}</h4>
                             <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                               <span>{video.date}</span>
                               <span>•</span>
                               <span>{video.duration}</span>
                             </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 border-t text-center">
                       <Button variant="ghost" size="sm" className="w-full h-8 text-xs text-muted-foreground hover:text-foreground">
                          View All 12 Documentations
                       </Button>
                    </div>
                  </CardContent>
               </Card>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}
