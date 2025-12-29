import { Plantation } from "./types";

export interface RecoveryPhaseData {
  id: number;
  name: string;
  duration: string;
  description: string;
  color: string;
  textColor: string;
  bgColor: string;
  totalCost: number;
}

export class RecoveryCostCalculator {
  private plantations: Plantation[];

  // Biaya per Hektar (sesuai instruksi sebelumnya)
  // Phase 1: Basic Needs (Month 1-3)
  private static readonly PHASE_1_RATES = {
    high: 2293000,
    medium: 1793000,
    low: 1793000,
  };

  // Phase 2: Land Recovery (Month 4-6)
  private static readonly PHASE_2_RATES = {
    high: 4325000,
    medium: 2162500,
    low: 1081250,
  };

  // Phase 3: Economic Recovery (Month 7-12)
  private static readonly PHASE_3_RATES = {
    high: 5500000,
    medium: 2750000,
    low: 1375000,
  };

  private static readonly PHASE_INFO = [
    {
      id: 1,
      name: "Basic Needs",
      duration: "Month 1-3",
      description: "Food packages (rice, oil, sugar), clean water, emergency tents (heavy only), sanitation kits.",
      color: "blue",
      textColor: "text-blue-700",
      bgColor: "bg-blue-100"
    },
    {
      id: 2,
      name: "Land Recovery",
      duration: "Month 4-6",
      description: "Land clearing, coffee/cocoa seeds (200/100/50), fertilizer subsidies, irrigation repair.",
      color: "emerald",
      textColor: "text-emerald-700",
      bgColor: "bg-emerald-100"
    },
    {
      id: 3,
      name: "Economic Recovery",
      duration: "Month 7-12",
      description: "Farming tools (sprayers, pumps), training, micro-finance capital (~Rp 1M), market access.",
      color: "amber",
      textColor: "text-amber-700",
      bgColor: "bg-amber-100"
    }
  ];

  constructor(plantations: Plantation[]) {
    this.plantations = plantations;
  }

  /**
   * Menghitung total area terdampak berdasarkan tingkat keparahan
   * Logic baru:
   * - High: Banjir AND Longsor
   * - Medium: Longsor Only
   * - Low: Banjir Only
   */
  public getAffectedArea(severity: 'high' | 'medium' | 'low'): number {
    return this.plantations
      .filter(p => {
        const isFlooded = p.impact?.isFlooded;
        const isLandslide = p.impact?.isLandslide;

        if (severity === 'high') {
          return isFlooded && isLandslide;
        } else if (severity === 'medium') {
          return isLandslide && !isFlooded;
        } else if (severity === 'low') {
          return isFlooded && !isLandslide;
        }
        return false;
      })
      .reduce((acc, p) => acc + (p.impact?.affectedAreaHa || 0), 0);
  }

  /**
   * Menghitung biaya untuk fase tertentu dan tingkat keparahan tertentu
   */
  public calculateCost(phase: 1 | 2 | 3, severity: 'high' | 'medium' | 'low'): number {
    const area = this.getAffectedArea(severity);
    let rate = 0;

    switch (phase) {
      case 1:
        rate = RecoveryCostCalculator.PHASE_1_RATES[severity];
        break;
      case 2:
        rate = RecoveryCostCalculator.PHASE_2_RATES[severity];
        break;
      case 3:
        rate = RecoveryCostCalculator.PHASE_3_RATES[severity];
        break;
    }

    return area * rate;
  }

  /**
   * Menghitung total biaya untuk satu fase (semua severity)
   */
  public getPhaseTotal(phase: 1 | 2 | 3): number {
    return (
      this.calculateCost(phase, 'high') +
      this.calculateCost(phase, 'medium') +
      this.calculateCost(phase, 'low')
    );
  }

  /**
   * Menghitung Grand Total semua fase
   */
  public getGrandTotal(): number {
    return this.getPhaseTotal(1) + this.getPhaseTotal(2) + this.getPhaseTotal(3);
  }

  /**
   * Mendapatkan data lengkap untuk semua fase
   */
  public getRecoveryPhases(): RecoveryPhaseData[] {
    return RecoveryCostCalculator.PHASE_INFO.map(info => ({
      ...info,
      totalCost: this.getPhaseTotal(info.id as 1 | 2 | 3)
    }));
  }
}
