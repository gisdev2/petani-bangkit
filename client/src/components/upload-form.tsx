import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, FileUp, MapPin, Loader2, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

export function UploadForm() {
  const [isUploading, setIsUploading] = useState(false);
  const [, setLocation] = useLocation();

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);
    // Simulate processing delay
    setTimeout(() => {
      setIsUploading(false);
      setLocation("/dashboard");
    }, 2000);
  };

  return (
    <Card className="h-full border-none shadow-none bg-transparent">
      <CardHeader className="px-0 pt-0">
        <CardTitle className="text-xl font-heading font-semibold flex items-center gap-2">
          <Upload className="size-5 text-primary" />
          Add New Plantation Data
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Upload spatial files to instantly detect flood impact.
        </p>
      </CardHeader>
      <CardContent className="px-0">
        <form onSubmit={handleUpload} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="file-upload" className="font-medium text-foreground">1. Upload Spatial File</Label>
              <div className="border-2 border-dashed border-input hover:border-primary/50 transition-colors rounded-lg p-6 flex flex-col items-center justify-center bg-card text-center cursor-pointer group">
                <div className="size-10 rounded-full bg-muted group-hover:bg-primary/10 flex items-center justify-center mb-2 transition-colors">
                  <FileUp className="size-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <p className="text-sm font-medium">Click to browse or drag file</p>
                <p className="text-xs text-muted-foreground mt-1">Supports KML, GeoJSON, SHP</p>
                <Input id="file-upload" type="file" className="hidden" />
              </div>
            </div>
            
            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Or Manual Entry</span>
              </div>
            </div>

            <div className="space-y-2">
               <Label className="font-medium text-foreground">2. Enter Coordinates</Label>
               <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Input id="lat" placeholder="Latitude (e.g., 4.65)" className="h-10" />
                </div>
                <div className="space-y-1.5">
                  <Input id="lng" placeholder="Longitude (e.g., 96.85)" className="h-10" />
                </div>
              </div>
            </div>
          </div>

          <Button type="submit" size="lg" className="w-full h-12 text-base font-semibold shadow-md" disabled={isUploading}>
            {isUploading ? (
              <>
                <Loader2 className="mr-2 size-5 animate-spin" />
                Analyzing Sentinel-1 Data...
              </>
            ) : (
              <>
                Start Analysis <ArrowRight className="ml-2 size-5" />
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
