import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, FileUp, MapPin, Loader2, Plus, ArrowRight } from "lucide-react";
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
    <Card className="border shadow-sm bg-card">
      <CardContent className="p-3">
        <form onSubmit={handleUpload} className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
             <Label className="text-xs font-bold uppercase text-muted-foreground">Add Data</Label>
             <span className="text-[10px] text-muted-foreground">Coordinates or KML</span>
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            <div className="relative">
               <Input 
                 id="lat" 
                 placeholder="Lat" 
                 className="h-8 text-xs bg-muted/20" 
               />
            </div>
            <div className="relative">
               <Input 
                 id="lng" 
                 placeholder="Lng" 
                 className="h-8 text-xs bg-muted/20" 
               />
            </div>
          </div>
          
          <div className="relative group">
              <Input 
                id="file-upload" 
                type="file" 
                className="opacity-0 absolute inset-0 w-full h-full cursor-pointer z-10" 
              />
              <div className="flex items-center justify-center gap-2 py-1.5 border border-dashed rounded hover:bg-muted/50 transition-colors">
                <FileUp className="size-3 text-muted-foreground" />
                <span className="text-[10px] text-muted-foreground">Upload File</span>
              </div>
          </div>

          <Button type="submit" size="sm" className="w-full h-8 text-xs font-semibold" disabled={isUploading}>
            {isUploading ? (
              <Loader2 className="size-3 animate-spin" />
            ) : (
              <>
                Analyze <ArrowRight className="ml-1 size-3" />
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
