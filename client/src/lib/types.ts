export interface Plantation {
  id: string;
  name: string;
  owner: string;
  village: string;
  district: string;
  areaHa: number;
  cropType: string;
  coordinates: [number, number];
  polygon?: [number, number][];
  status: string;
  impact?: {
    isFlooded: boolean;
    isLandslide: boolean;
    severity: 'high' | 'medium' | 'low' | 'none';
    affectedAreaHa: number;
    confidence: number;
    lastUpdated: string;
  };
}

export interface CostEstimate {
  basicNeeds: number;
  landRecovery: number;
  economicRecovery: number;
  total: number;
  currency: string;
}

export interface PhaseCost {
  phase1: number; // Basic Needs (Month 1-3)
  phase2: number; // Land Recovery (Month 4-6)
  phase3: number; // Economic Recovery (Month 7-12)
  total: number;
}

export interface DistrictStats {
  districtAreaHa: number;
  floodAreaHa: number;
  landslideAreaHa: number;
  cocoaAreaHa: number;
  cocoaFloodAreaHa: number;
  coffeeFloodAreaHa: number;
  cocoaLandslideAreaHa: number;
  coffeeLandslideAreaHa: number;
}
