import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, FileUp, MapPin, Loader2, Search, Plus } from "lucide-react";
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
    <Card className="border-none shadow-sm bg-card/50 backdrop-blur-sm">
      <CardContent className="p-4">
        <form onSubmit={handleUpload} className="flex flex-col md:flex-row items-end md:items-center gap-4">
          
          {/* File Upload Section */}
          <div className="flex-1 w-full md:w-auto">
            <Label htmlFor="file-upload" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
              1. Upload Spatial Data
            </Label>
            <div className="relative group">
              <Input 
                id="file-upload" 
                type="file" 
                className="opacity-0 absolute inset-0 w-full h-full cursor-pointer z-10" 
              />
              <div className="flex items-center gap-3 px-3 py-2 bg-background border rounded-md group-hover:border-primary/50 transition-colors h-10">
                <div className="bg-primary/10 p-1 rounded">
                  <FileUp className="size-4 text-primary" />
                </div>
                <span className="text-sm text-muted-foreground truncate">Choose KML/GeoJSON...</span>
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center h-10 pt-6">
            <span className="text-xs font-bold text-muted-foreground uppercase">OR</span>
          </div>

          {/* Coordinates Section */}
          <div className="flex-[2] w-full md:w-auto flex gap-3">
            <div className="flex-1">
              <Label htmlFor="lat" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
                Latitude
              </Label>
              <div className="relative">
                <MapPin className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
                <Input id="lat" placeholder="4.65" className="pl-9 bg-background h-10" />
              </div>
            </div>
            <div className="flex-1">
              <Label htmlFor="lng" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
                Longitude
              </Label>
              <Input id="lng" placeholder="96.85" className="bg-background h-10" />
            </div>
          </div>

          {/* Action Button */}
          <div className="w-full md:w-auto pt-6">
            <Button type="submit" size="default" className="w-full md:w-auto h-10 font-semibold shadow-sm bg-primary hover:bg-primary/90 min-w-[140px]" disabled={isUploading}>
              {isUploading ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Plus className="mr-2 size-4" />
                  Add Data
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
