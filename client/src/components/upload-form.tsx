import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, FileUp, MapPin, Loader2 } from "lucide-react";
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
    <Card className="w-full max-w-md mx-auto border-2 border-dashed border-muted-foreground/20 shadow-none bg-muted/5">
      <CardContent className="pt-6">
        <form onSubmit={handleUpload} className="space-y-6">
          <div className="text-center space-y-2">
            <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Upload className="size-6 text-primary" />
            </div>
            <h3 className="font-heading font-semibold text-lg">Upload Plantation Data</h3>
            <p className="text-sm text-muted-foreground">
              Upload KML, GeoJSON, or Shapefile to begin analysis.
            </p>
          </div>

          <div className="space-y-4">
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Label htmlFor="file-upload">Spatial File</Label>
              <div className="flex gap-2">
                <Input id="file-upload" type="file" className="bg-background" />
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Or enter coordinates</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="grid gap-1.5">
                <Label htmlFor="lat">Latitude</Label>
                <Input id="lat" placeholder="4.65" />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="lng">Longitude</Label>
                <Input id="lng" placeholder="96.85" />
              </div>
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={isUploading}>
            {isUploading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing Sentinel-1 Data...
              </>
            ) : (
              <>
                Start Analysis
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
