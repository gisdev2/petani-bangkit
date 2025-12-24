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
