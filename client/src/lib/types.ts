
export type Severity = 'low' | 'medium' | 'high' | 'none';

export interface Plantation {
  id: string;
  name: string;
  owner: string;
  village: string;
  district: string;
  areaHa: number;
  cropType: 'Coffee' | 'Cocoa';
  coordinates: [number, number]; // Lat, Lng center
  polygon?: [number, number][]; // Array of coordinates
  status: 'analyzing' | 'complete';
  impact?: ImpactAssessment;
}

export interface ImpactAssessment {
  isFlooded: boolean;
  isLandslide: boolean;
  severity: Severity;
  floodDepth?: number; // meters, mock
  affectedAreaHa: number;
  confidence: number; // 0-1
  lastUpdated: string;
}

export interface CostEstimate {
  basicNeeds: number;
  landRecovery: number;
  economicRecovery: number;
  total: number;
  currency: string;
}
