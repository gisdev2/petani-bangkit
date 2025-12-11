import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { UploadForm } from "@/components/upload-form";
import { ArrowRight, Activity, Map, Banknote } from "lucide-react";
import heroImage from "@assets/generated_images/satellite_view_of_coffee_plantation_in_aceh_with_river.png";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Hero Section */}
      <header className="relative w-full h-[500px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 z-10 bg-black/60 backdrop-blur-[2px]" />

        <div className="relative z-20 text-center max-w-3xl px-6 space-y-6">
          <div className="inline-block px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white text-sm font-medium animate-in fade-in slide-in-from-bottom-4 duration-700">
            Rapid Disaster Response System
          </div>
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-white tracking-tight animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
            Monitor Flood Impact on <br/>
            <span className="text-primary-foreground/90">Coffee & Cocoa Plantations</span>
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
            Utilizing Sentinel-1 radar satellite data to detect floods and landslides in Aceh & North Sumatra. 
            Get instant damage assessment and recovery cost estimates for 2026.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            <Link href="/dashboard">
              <Button size="lg" className="h-12 px-8 text-base bg-white text-black hover:bg-white/90 border-none">
                View Live Dashboard <ArrowRight className="ml-2 size-4" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-16">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-heading font-bold text-foreground">
              How It Works
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Our platform helps farmers, agribusinesses, and government agencies identify affected land without needing immediate field surveys.
            </p>
            
            <div className="space-y-6 pt-4">
              <div className="flex gap-4">
                <div className="size-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                  <Map className="size-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">1. Upload Spatial Data</h3>
                  <p className="text-muted-foreground">Input GPS coordinates or upload plantation polygons (KML/GeoJSON).</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="size-10 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                  <Activity className="size-5 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">2. Automated Analysis</h3>
                  <p className="text-muted-foreground">We compare pre and post-disaster Sentinel-1 imagery to detect waterlogging and soil displacement.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="size-10 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                  <Banknote className="size-5 text-green-600" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">3. Cost Estimation</h3>
                  <p className="text-muted-foreground">Get detailed recovery budgets covering basic needs, land restoration, and economic support.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-xl shadow-xl border p-1 md:p-6 md:rotate-2 hover:rotate-0 transition-transform duration-500">
             <UploadForm />
          </div>
        </div>
      </main>

      <footer className="bg-muted py-12 px-6 border-t">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-sm text-muted-foreground">
            © 2025 Aceh Impact Monitor. Built for humanitarian aid.
          </div>
          <div className="flex gap-6 text-sm font-medium">
             <a href="#" className="hover:underline">Documentation</a>
             <a href="#" className="hover:underline">Privacy Policy</a>
             <a href="#" className="hover:underline">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
