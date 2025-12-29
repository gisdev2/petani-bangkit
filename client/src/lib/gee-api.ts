import { DistrictStats } from "./types";

const API_BASE_URL = "https://api-v2.sustainit.id/api/v1/gee";

interface AreaStatsResponse {
  dataset?: string;
  commodity?: string;
  location: {
    country: string;
    province: string;
    district: string;
  };
  scale_used: number;
  area_sqm: number;
  area_ha: number;
}

export async function fetchFloodStats(province: string, district: string, dataset: string = 'flood_hazard'): Promise<AreaStatsResponse> {
  const params = new URLSearchParams({
    dataset,
    country: 'Indonesia',
    province,
    district
  });
  const response = await fetch(`${API_BASE_URL}/flood/stats?${params}`);
  if (!response.ok) throw new Error('Failed to fetch flood stats');
  return response.json();
}

export async function fetchLandslideStats(province: string, district: string, dataset: string = 'landslide_nov_dec_2025'): Promise<AreaStatsResponse> {
  const params = new URLSearchParams({
    dataset,
    country: 'Indonesia',
    province,
    district
  });
  const response = await fetch(`${API_BASE_URL}/landslide/stats?${params}`);
  if (!response.ok) throw new Error('Failed to fetch landslide stats');
  return response.json();
}

export async function fetchCommodityStats(province: string, district: string, commodity: string): Promise<AreaStatsResponse> {
  const params = new URLSearchParams({
    commodity,
    country: 'Indonesia',
    province,
    district
  });
  const response = await fetch(`${API_BASE_URL}/commodity/stats?${params}`);
  if (!response.ok) throw new Error('Failed to fetch commodity stats');
  return response.json();
}

export async function fetchIntersectionStats(province: string, district: string, type: string, commodity: string): Promise<AreaStatsResponse> {
  const params = new URLSearchParams({
    type,
    commodity,
    country: 'Indonesia',
    province,
    district
  });
  const response = await fetch(`${API_BASE_URL}/intersection/stats?${params}`);
  if (!response.ok) throw new Error('Failed to fetch intersection stats');
  return response.json();
}

export async function fetchDistrictStats(province: string, district: string): Promise<DistrictStats> {
  try {
    // Fetch district area from local API
    const localStatsPromise = fetch("/api/district-stats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ province, district }),
    }).then(res => res.ok ? res.json() : { districtAreaHa: 0 });

    const [
      localStats,
      flood, 
      landslide, 
      cocoa, 
      cocoaFlood,
      coffeeFlood,
      cocoaLandslide,
      coffeeLandslide
    ] = await Promise.all([
      localStatsPromise,
      fetchFloodStats(province, district, 'flood_hazard'),
      fetchLandslideStats(province, district, 'landslide_nov_dec_2025'),
      fetchCommodityStats(province, district, 'cocoa'),
      fetchIntersectionStats(province, district, 'commodity_flood', 'cocoa'),
      fetchIntersectionStats(province, district, 'commodity_flood', 'coffee'),
      fetchIntersectionStats(province, district, 'commodity_landslide', 'cocoa'),
      fetchIntersectionStats(province, district, 'commodity_landslide', 'coffee')
    ]);

    return {
      districtAreaHa: localStats.districtAreaHa || 0,
      floodAreaHa: flood.area_ha,
      landslideAreaHa: landslide.area_ha,
      cocoaAreaHa: cocoa.area_ha,
      cocoaFloodAreaHa: cocoaFlood.area_ha,
      coffeeFloodAreaHa: coffeeFlood.area_ha,
      cocoaLandslideAreaHa: cocoaLandslide.area_ha,
      coffeeLandslideAreaHa: coffeeLandslide.area_ha
    };
  } catch (error) {
    console.error("Error fetching district stats:", error);
    return {
      districtAreaHa: 0,
      floodAreaHa: 0,
      landslideAreaHa: 0,
      cocoaAreaHa: 0,
      cocoaFloodAreaHa: 0,
      coffeeFloodAreaHa: 0,
      cocoaLandslideAreaHa: 0,
      coffeeLandslideAreaHa: 0
    };
  }
}

export function getTileUrl(type: 'flood' | 'landslide' | 'commodity', dataset: string, province: string, district: string): string {
  const baseUrl = `${API_BASE_URL}/${type}/tiles/${dataset}/{z}/{x}/{y}`;
  const params = new URLSearchParams({
    country: 'Indonesia',
    province,
    district
  });
  return `${baseUrl}?${params.toString()}`;
}
