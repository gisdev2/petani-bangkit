import { Layout } from "@/components/layout";
import { MapView } from "@/components/map-view";
import { ImpactSummary } from "@/components/impact-summary";
import { CostEstimator } from "@/components/cost-estimator";
import { MOCK_PLANTATIONS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import React, { useState } from "react";

export default function Dashboard() {
  const [showReferences, setShowReferences] = useState(false);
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
          <Button variant="outline" size="sm" className="gap-2" onClick={() => setShowReferences(true)}>
            References
          </Button>
          <Button size="sm" className="gap-2">
            <RefreshCw className="size-4" />
            Refresh Data
          </Button>
        </div>
      </div>
      {/* References Modal */}
      {showReferences && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl shadow-2xl border w-full max-w-2xl p-6 relative animate-fade-in overflow-y-auto max-h-[90vh]">
            <button
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 text-xl font-bold"
              onClick={() => setShowReferences(false)}
              aria-label="Close"
            >
              ×
            </button>
            <div className="font-bold text-lg text-primary mb-4">Metodologi Flood Layer (Sentinel-1)</div>
            <div className="prose prose-sm max-w-none text-xs">
              <h3>1. Sumber Data</h3>
              <ul>
                <li><b>Satelit:</b> Sentinel-1 (C-band Synthetic Aperture Radar)</li>
                <li><b>Produk:</b> Sentinel-1 GRD (Ground Range Detected)</li>
                <li><b>Resolusi:</b> ~10 meter</li>
                <li><b>Polarisasi:</b> VV (Vertical transmit, Vertical receive)</li>
                <li><b>Periode Analisis:</b> 2021–2025 (bisa disesuaikan)</li>
              </ul>
              <h3>2. Proses Pengolahan Data</h3>
              <ol>
                <li><b>Seleksi Citra Musiman:</b> Musim Basah (Desember), Musim Kering (Agustus). Untuk setiap tahun, ambil citra pada dua periode tersebut.</li>
                <li><b>Preprocessing:</b> Filter area, pilih band 'VV', speckle filtering, composite minimum (10th percentile).</li>
                <li><b>Deteksi Air:</b> Piksel dengan nilai VV &lt; -15 dB dianggap air. Output: binary mask.</li>
                <li><b>Deteksi Banjir Sementara:</b> Piksel air di musim basah tapi kering di musim kering. Output: layer banjir tahunan.</li>
                <li><b>Indeks Hazard Banjir:</b> Jumlah tahun piksel banjir dibagi total tahun. Output: layer kontinu 0–1.</li>
                <li><b>Deteksi Air Permanen:</b> Piksel selalu air di semua musim/tahun. Output: layer binary air permanen.</li>
              </ol>
              <h3>3. Visualisasi</h3>
              <ul>
                <li><b>Flood Hazard Index:</b> Skala warna putih (0) ke merah (1)</li>
                <li><b>Permanent Water:</b> Biru</li>
                <li><b>Flood Year:</b> Cyan</li>
              </ul>
              <h3>4. Catatan Teknis</h3>
              <ul>
                <li><b>Cloud Masking:</b> Tidak diperlukan (radar tidak terpengaruh awan)</li>
                <li><b>Vegetasi:</b> Vegetasi rapat bisa mengurangi sensitivitas deteksi air/banjir</li>
                <li><b>Urban Area:</b> Refleksi bangunan bisa menyebabkan false positive</li>
                <li><b>Threshold:</b> Nilai -15 dB dapat disesuaikan untuk sensitivitas lokal</li>
              </ul>
              <h3>5. Referensi</h3>
              <ul>
                <li><a href="https://sentinel.esa.int/web/sentinel/user-guides/sentinel-1-sar" target="_blank" rel="noopener noreferrer">Sentinel-1 User Guide</a></li>
                <li><a href="https://developers.google.com/earth-engine/datasets/catalog/COPERNICUS_S1_GRD" target="_blank" rel="noopener noreferrer">Earth Engine Sentinel-1 Documentation</a></li>
                <li>Pekel et al. (2016), High-resolution mapping of global surface water and its long-term changes, Nature</li>
              </ul>
              <hr className="my-2" />
              <div className="text-xs text-muted-foreground">Dokumentasi ini menjelaskan secara detail tahapan pembuatan layer banjir berbasis radar Sentinel-1 yang digunakan pada API multilayer.</div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button
                className="bg-primary text-white px-4 py-2 rounded shadow hover:bg-primary/90 text-xs font-semibold"
                onClick={() => setShowReferences(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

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
