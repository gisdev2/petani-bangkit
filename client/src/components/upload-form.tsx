import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Upload, FileUp, MapPin, Loader2, Plus } from "lucide-react";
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
        <form onSubmit={handleUpload} className="flex flex-col md:flex-row items-start gap-4">
          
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
              <div className="flex items-center gap-3 px-3 py-2 bg-background border rounded-md group-hover:border-primary/50 transition-colors h-20">
                <div className="bg-primary/10 p-2 rounded-full">
                  <FileUp className="size-5 text-primary" />
                </div>
                <div className="overflow-hidden">
                  <span className="text-sm font-medium block truncate">Choose File</span>
                  <span className="text-xs text-muted-foreground truncate block">KML, GeoJSON, SHP</span>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center h-20 pt-6">
            <span className="text-xs font-bold text-muted-foreground uppercase">OR</span>
          </div>

          {/* Coordinates Section */}
          <div className="flex-[2] w-full md:w-auto">
            <Label htmlFor="coords" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
              2. Enter Coordinates (Batch)
            </Label>
            <div className="relative">
              <MapPin className="absolute left-2.5 top-3 size-4 text-muted-foreground" />
              <Textarea 
                id="coords" 
                placeholder="4.65, 96.85&#10;4.72, 96.90&#10;4.68, 96.88" 
                className="pl-9 bg-background h-20 min-h-[80px] font-mono text-xs resize-none leading-relaxed" 
              />
            </div>
          </div>

          {/* Action Button */}
          <div className="w-full md:w-auto pt-6 h-full flex items-end">
            <Button type="submit" size="default" className="w-full md:w-auto h-20 font-semibold shadow-sm bg-primary hover:bg-primary/90 min-w-[120px]" disabled={isUploading}>
              {isUploading ? (
                <div className="flex flex-col items-center gap-1">
                  <Loader2 className="size-5 animate-spin" />
                  <span className="text-xs">Processing...</span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-1">
                  <Plus className="size-5" />
                  <span>Add Data</span>
                </div>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
