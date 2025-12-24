import { Plantation } from './types';

// Centered around Aceh Tengah / Bener Meriah
const CENTER_LAT = 4.65;
const CENTER_LNG = 96.85;

export const MOCK_PLANTATIONS: Plantation[] = [
  {
    id: 'p1',
    name: 'Kebun Kopi Gayo A',
    owner: 'Pak Rahman',
    village: 'Wih Pesam',
    district: 'Bener Meriah',
    areaHa: 2.5,
    cropType: 'Coffee',
    coordinates: [4.72, 96.82],
    status: 'complete',
    impact: {
      isFlooded: true,
      isLandslide: false,
      severity: 'high',
      affectedAreaHa: 2.0,
      confidence: 0.92,
      lastUpdated: '2025-11-29',
    },
  },
  {
    id: 'p2',
    name: 'Lahan Kakao Sejahtera',
    owner: 'Ibu Siti',
    village: 'Timang Gajah',
    district: 'Bener Meriah',
    areaHa: 1.8,
    cropType: 'Cocoa',
    coordinates: [4.68, 96.85],
    status: 'complete',
    impact: {
      isFlooded: true,
      isLandslide: true,
      severity: 'medium',
      affectedAreaHa: 0.9,
      confidence: 0.85,
      lastUpdated: '2025-11-29',
    },
  },
  {
    id: 'p3',
    name: 'Kebun Kopi Lereng',
    owner: 'Pak Yusuf',
    village: 'Pegasing',
    district: 'Aceh Tengah',
    areaHa: 3.2,
    cropType: 'Coffee',
    coordinates: [4.62, 96.88],
    status: 'complete',
    impact: {
      isFlooded: false,
      isLandslide: false,
      severity: 'low',
      affectedAreaHa: 0,
      confidence: 0.98,
      lastUpdated: '2025-11-29',
    },
  },
  {
    id: 'p4',
    name: 'Kebun Bukit Harapan',
    owner: 'Kelompok Tani Maju',
    village: 'Jagong Jeget',
    district: 'Aceh Tengah',
    areaHa: 5.0,
    cropType: 'Coffee',
    coordinates: [4.55, 96.90],
    status: 'complete',
    impact: {
      isFlooded: false,
      isLandslide: true,
      severity: 'high',
      affectedAreaHa: 2.5,
      confidence: 0.88,
      lastUpdated: '2025-11-29',
    },
  },
];

// Helper to generate a polygon around a point
export const generatePolygon = (center: [number, number], size: number = 0.005): [number, number][] => {
  const [lat, lng] = center;
  return [
    [lat + size, lng - size],
    [lat + size, lng + size],
    [lat - size, lng + size],
    [lat - size, lng - size],
  ];
};
