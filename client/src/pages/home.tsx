import { Layout } from "@/components/layout";
import { MapView } from "@/components/map-view";
import { ImpactSummary } from "@/components/impact-summary";
import { CostEstimator } from "@/components/cost-estimator";
import { DonationTracker } from "@/components/donation-tracker";
import { DistrictDetailPanel } from "@/components/district-detail-panel";
import { MOCK_PLANTATIONS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { RefreshCw, PlayCircle } from "lucide-react";
import { UploadForm } from "@/components/upload-form";
import videoThumbnail from "@assets/generated_images/field_activity_humanitarian_aid_distribution_in_aceh_indonesia.png";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import React, { useState, useEffect } from "react";
import { DistrictData } from "@/lib/geojson-utils";

const videos = [
  { title: "Drone Survey: Aceh Tengah", duration: "2:15", date: "Dec 10, 2025" },
  { title: "Aid Distribution: Bener Meriah", duration: "3:40", date: "Dec 08, 2025" },
  { title: "Community Meeting: Gayo Lues", duration: "1:55", date: "Dec 05, 2025" },
];

export default function Home() {
  const [showReferences, setShowReferences] = useState(false);
  const [geojsonData, setGeojsonData] = useState<any>(null);
  const [uploadedGeojson, setUploadedGeojson] = useState<any>(null);
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictData | null>(null);
  const [loadingAnalyze, setLoadingAnalyze] = useState(false);

  // Load geojson on mount
  useEffect(() => {
    const loadGeoJSON = async () => {
      try {
        const response = await fetch('/GAUL2024_L2_Aceh_Sumut_Sumbar_1766544204812.geojson');
        const data = await response.json();
        setGeojsonData(data);
      } catch (e) {
        console.error('Failed to load geojson:', e);
      }
    };
    loadGeoJSON();
  }, []);

  // Handler untuk UploadForm - now handles district selection
  const handleDistrictSelect = async (payload: any) => {
    // payload: { district, geojson }
    setSelectedDistrict(payload.district);
    setUploadedGeojson(payload.geojson);
    setLoadingAnalyze(true);

    try {
      // Simulate analysis
      await new Promise(resolve => setTimeout(resolve, 500));
    } catch (e) {
      console.error("Failed to analyze district data:", e);
    } finally {
      setLoadingAnalyze(false);
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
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
            <Button
              variant="outline"
              size="lg"
              className="h-10 px-4 border shadow-sm font-medium text-sm gap-2 bg-background hover:bg-muted/50 transition-all w-full md:w-auto"
              onClick={() => setShowReferences(true)}
            >
              References
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-10 px-4 font-medium text-sm gap-2 shadow-sm bg-background hover:bg-muted/50 text-foreground border w-full md:w-auto"
            >
              <RefreshCw className="size-4" />
              Refresh Data
            </Button>
          </div>

          {/* MODERN REFERENCES MODAL */}
          {showReferences && (
            <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/50 backdrop-blur-sm">
              <div className="relative w-full max-w-3xl mx-4 rounded-2xl shadow-2xl border border-border bg-gradient-to-b from-background/95 to-muted/80 overflow-hidden">
                {/* Top Accent Bar */}
                <div className="h-1 w-full bg-gradient-to-r from-primary via-emerald-400 to-sky-400" />

                {/* Header */}
                <div className="flex items-start justify-between px-6 pt-5 pb-3">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-primary/10 text-[11px] font-medium text-primary">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                      Flood Layer Documentation
                    </div>
                    <h2 className="text-xl font-semibold text-foreground flex items-center gap-2 mt-1">
                      Metodologi Flood Layer (Sentinel-1)
                    </h2>
                    <p className="text-xs text-muted-foreground max-w-xl">
                      Ringkasan end-to-end bagaimana layer banjir dihasilkan dari citra radar Sentinel-1,
                      mulai dari sumber data, preprocessing, hingga penurunan indeks hazard.
                    </p>
                  </div>

                  <button
                    className="ml-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground transition-colors"
                    onClick={() => setShowReferences(false)}
                    aria-label="Close"
                  >
                    ✕
                  </button>
                </div>

                {/* Content */}
                <div className="px-6 pb-5 pt-1 max-h-[70vh] overflow-y-auto custom-scrollbar">
                  <div className="grid gap-4 md:grid-cols-3 text-xs">
                    {/* Column 1: Sumber Data */}
                    <div className="md:col-span-1 space-y-3">
                      <div className="rounded-xl border bg-background/80 p-3 shadow-sm">
                        <div className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground mb-1">
                          1 · Sumber Data
                        </div>
                        <ul className="space-y-1.5">
                          <li>
                            <span className="font-semibold">Satelit:</span> Sentinel-1 (C-band SAR)
                          </li>
                          <li>
                            <span className="font-semibold">Produk:</span> GRD (Ground Range Detected)
                          </li>
                          <li>
                            <span className="font-semibold">Resolusi:</span> ±10 meter
                          </li>
                          <li>
                            <span className="font-semibold">Polarisasi:</span> VV
                          </li>
                          <li>
                            <span className="font-semibold">Periode:</span> 2021–2025 (dapat diubah)
                          </li>
                        </ul>
                      </div>

                      <div className="rounded-xl border bg-background/80 p-3 shadow-sm">
                        <div className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground mb-1">
                          2 · Visualisasi Layer
                        </div>
                        <ul className="space-y-1.5">
                          <li>
                            <span className="inline-flex h-3 w-3 rounded bg-pink-300 border mr-1 align-middle" />
                            <span className="align-middle">
                              <span className="font-semibold">Flood Hazard Index:</span> 0–1 (low → high)
                            </span>
                          </li>
                          <li>
                            <span className="inline-flex h-3 w-3 rounded bg-blue-500 border mr-1 align-middle" />
                            <span className="align-middle">
                              <span className="font-semibold">Permanent Water:</span> area air abadi
                            </span>
                          </li>
                          <li>
                            <span className="inline-flex h-3 w-3 rounded bg-cyan-400 border mr-1 align-middle" />
                            <span className="align-middle">
                              <span className="font-semibold">Flood Year:</span> banjir pada tahun tertentu
                            </span>
                          </li>
                        </ul>
                      </div>
                    </div>

                    {/* Column 2: Proses Pengolahan */}
                    <div className="md:col-span-2 space-y-3">
                      <div className="rounded-xl border bg-background/80 p-3 shadow-sm">
                        <div className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground mb-1">
                          3 · Proses Pengolahan Data
                        </div>
                        <ol className="space-y-1.5 list-decimal list-inside">
                          <li>
                            <span className="font-semibold">Seleksi Musiman:</span> pilih citra{" "}
                            <span className="font-mono">Desember (basah)</span> dan{" "}
                            <span className="font-mono">Agustus (kering)</span> setiap tahun.
                          </li>
                          <li>
                            <span className="font-semibold">Preprocessing:</span> subset area studi, pilih band VV,
                            lakukan speckle filtering, dan komposit minimum (10th percentile).
                          </li>
                          <li>
                            <span className="font-semibold">Deteksi Air:</span> piksel dengan VV &lt; −15 dB
                            diklasifikasikan sebagai air (binary water mask).
                          </li>
                          <li>
                            <span className="font-semibold">Banjir Sementara:</span> piksel air di musim basah tetapi
                            kering di musim kering → dianggap sebagai kejadian banjir tahunan.
                          </li>
                          <li>
                            <span className="font-semibold">Indeks Hazard:</span> jumlah tahun banjir / total tahun,
                            menghasilkan nilai 0–1 per piksel.
                          </li>
                          <li>
                            <span className="font-semibold">Air Permanen:</span> piksel yang konsisten air di semua
                            musim/tahun → layer permanent water.
                          </li>
                        </ol>
                      </div>

                      <div className="rounded-xl border bg-background/80 p-3 shadow-sm">
                        <div className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground mb-1">
                          4 · Catatan Teknis & Keterbatasan
                        </div>
                        <ul className="space-y-1.5">
                          <li>
                            <span className="font-semibold">Cloud masking:</span> tidak diperlukan (SAR tidak
                            terpengaruh awan).
                          </li>
                          <li>
                            <span className="font-semibold">Vegetasi rapat:</span> dapat mengurangi sensitivitas deteksi
                            air di bawah kanopi.
                          </li>
                          <li>
                            <span className="font-semibold">Area urban:</span> refleksi bangunan (layover) bisa
                            memunculkan false positive.
                          </li>
                          <li>
                            <span className="font-semibold">Threshold −15 dB:</span> dapat dikalibrasi ulang untuk
                            wilayah tertentu jika diperlukan.
                          </li>
                        </ul>
                      </div>

                      <div className="rounded-xl border bg-background/80 p-3 shadow-sm">
                        <div className="flex items-center justify-between mb-2">
                          <div className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                            5 · Referensi
                          </div>
                          <span className="text-[10px] rounded-full bg-muted px-2 py-0.5 text-muted-foreground">
                            External links
                          </span>
                        </div>
                        <ul className="space-y-1.5">
                          <li>
                            <a
                              href="https://sentinel.esa.int/web/sentinel/user-guides/sentinel-1-sar"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary hover:underline"
                            >
                              Sentinel-1 SAR User Guide (ESA)
                            </a>
                          </li>
                          <li>
                            <a
                              href="https://developers.google.com/earth-engine/datasets/catalog/COPERNICUS_S1_GRD"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary hover:underline"
                            >
                              Google Earth Engine · COPERNICUS/S1_GRD
                            </a>
                          </li>
                          <li>
                            Pekel et al. (2016). <i>High-resolution mapping of global surface water and its
                            long-term changes</i>. Nature.
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between border-t bg-background/80 px-6 py-3">
                  <span className="text-[11px] text-muted-foreground">
                    Dokumentasi ini digunakan sebagai dasar interpretasi layer banjir pada dashboard SustainIT.
                  </span>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 px-3 text-xs"
                      onClick={() => setShowReferences(false)}
                    >
                      Close
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input Section */}
        <section>
          <UploadForm onDistrictSelect={handleDistrictSelect} geojsonData={geojsonData} loading={loadingAnalyze} />
        </section>

        {/* Map Section with Detail Panel */}
        <section className="bg-card rounded-xl border shadow-sm overflow-hidden">
          <div className="p-4 border-b bg-muted/20 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <h2 className="text-lg font-heading font-semibold flex items-center gap-2">
              <span className="w-2 h-6 bg-primary rounded-full" />
              Spatial Visualization
            </h2>
            <div className="flex items-center gap-4">
              <span className="text-xs font-medium text-muted-foreground bg-background border px-2 py-1 rounded-full shadow-sm whitespace-nowrap">
                Source: GAUL 2024 District Boundaries
              </span>
            </div>
          </div>
          <div className="h-[70vh] w-full flex">
            <div className="flex-1 overflow-hidden">
              <MapView
                plantations={MOCK_PLANTATIONS}
                selectedDistrict={selectedDistrict || undefined}
                uploadedGeojson={uploadedGeojson}
              />
            </div>
            {selectedDistrict && (
              <div className="w-96 max-h-[70vh] bg-background border-l flex flex-col">
                <DistrictDetailPanel
                  district={selectedDistrict}
                  onClose={() => setSelectedDistrict(null)}
                />
              </div>
            )}
          </div>
        </section>

        {/* Summary */}
        <section>
          <ImpactSummary plantations={MOCK_PLANTATIONS} />
        </section>

        {/* Recovery & Donation */}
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
                    <div
                      key={idx}
                      className="flex gap-3 p-3 hover:bg-muted/50 transition-colors cursor-pointer group"
                    >
                      <div className="w-24 h-16 rounded overflow-hidden bg-muted flex-shrink-0 relative">
                        <img
                          src={videoThumbnail}
                          alt="Thumbnail"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
                          <PlayCircle className="size-6 text-white opacity-90 shadow-sm" />
                        </div>
                      </div>
                      <div className="flex flex-col justify-center">
                        <h4 className="text-sm font-medium leading-tight group-hover:text-primary transition-colors">
                          {video.title}
                        </h4>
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
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full h-8 text-xs text-muted-foreground hover:text-foreground"
                  >
                    View All 12 Documentations
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </Layout>
  );
}