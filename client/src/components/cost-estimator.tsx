import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Download, Info, ChevronDown, ChevronUp } from "lucide-react";
import { Plantation } from "@/lib/types";
import { useState } from "react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

interface CostEstimatorProps {
  plantations: Plantation[];
}

// Cost constants based on "Estimasi Biaya Pemulihan Petani Kopi dan Kakao Aceh" document
// Unit costs are per farmer/household (KK) in IDR

// Phase 1: Basic Needs (Month 1-3)
const PHASE_1_COSTS = {
  HEAVY: 2293000,  // ~Rp 2.3M per KK (Food, Water, Tent, Emergency Kit)
  MEDIUM: 1793000, // Reduced (No Tent)
  LIGHT: 1793000,  // Reduced (No Tent)
};

// Phase 2: Land Recovery (Month 4-6)
// Includes: Cleaning, Seeds, Fertilizer, Irrigation, Erosion Control
const PHASE_2_COSTS = {
  HEAVY: 4325000,  // Based on 200 seeds, 3 sacks fertilizer, higher labor
  MEDIUM: 2162500, // Based on 100 seeds, 1.5 sacks fertilizer
  LIGHT: 1081250,  // Based on 50 seeds, 0.5 sacks fertilizer
};

// Phase 3: Economic Recovery (Month 7-12)
// Includes: Tools, Training, Micro-finance, Diversification
const PHASE_3_COSTS = {
  HEAVY: 5500000,  // Full package (Tools, Training, Capital 1M, Diversification 1M)
  MEDIUM: 2750000, // Half package
  LIGHT: 1375000,  // Quarter package
};

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);
};

export function CostEstimator({ plantations }: CostEstimatorProps) {
  const [isOpen, setIsOpen] = useState(true);

  // Group by severity
  const heavyCount = plantations.filter(p => p.impact?.severity === 'high').length;
  const mediumCount = plantations.filter(p => p.impact?.severity === 'medium').length;
  const lightCount = plantations.filter(p => p.impact?.severity === 'low').length;

  // Calculate Totals per Phase
  const phase1Total = (PHASE_1_COSTS.HEAVY * heavyCount) + (PHASE_1_COSTS.MEDIUM * mediumCount) + (PHASE_1_COSTS.LIGHT * lightCount);
  const phase2Total = (PHASE_2_COSTS.HEAVY * heavyCount) + (PHASE_2_COSTS.MEDIUM * mediumCount) + (PHASE_2_COSTS.LIGHT * lightCount);
  const phase3Total = (PHASE_3_COSTS.HEAVY * heavyCount) + (PHASE_3_COSTS.MEDIUM * mediumCount) + (PHASE_3_COSTS.LIGHT * lightCount);
  
  const grandTotal = phase1Total + phase2Total + phase3Total;

  return (
    <Card className="overflow-hidden border shadow-sm">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CardHeader className="bg-muted/30 pb-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                 <CardTitle className="text-xl font-heading text-primary">Phased Recovery Plan (2026)</CardTitle>
                 <CollapsibleTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0 hover:bg-muted">
                       {isOpen ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
                    </Button>
                 </CollapsibleTrigger>
              </div>
              <CardDescription>Estimated budget required for 3-phase recovery based on damage severity.</CardDescription>
            </div>
            <div className="flex items-center gap-2">
               {!isOpen && (
                 <span className="font-bold text-primary mr-2 tabular-nums">{formatCurrency(grandTotal)}</span>
               )}
               <Button variant="outline" size="sm" className="gap-2 border-primary/20 text-primary hover:bg-primary/5">
                <Download className="size-4" />
                Export Plan
              </Button>
            </div>
          </div>
        </CardHeader>
        <CollapsibleContent>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[250px] pl-6">Recovery Phase</TableHead>
                  <TableHead className="text-right text-muted-foreground">Heavy <span className="text-xs">({heavyCount})</span></TableHead>
                  <TableHead className="text-right text-muted-foreground">Medium <span className="text-xs">({mediumCount})</span></TableHead>
                  <TableHead className="text-right text-muted-foreground">Light <span className="text-xs">({lightCount})</span></TableHead>
                  <TableHead className="text-right pr-6 font-bold text-foreground">Phase Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {/* Phase 1 */}
                <TableRow className="group">
                  <TableCell className="pl-6 align-top py-4">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 bg-blue-100 text-blue-700 font-bold text-xs px-2 py-0.5 rounded">PHASE 1</div>
                      <div>
                        <div className="font-semibold text-foreground">Basic Needs</div>
                        <div className="text-xs text-muted-foreground font-medium mt-0.5">Month 1-3</div>
                        <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed max-w-[180px]">
                          Food packages (rice, oil, sugar), clean water, emergency tents (heavy only), sanitation kits.
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground tabular-nums align-top py-4">{formatCurrency(PHASE_1_COSTS.HEAVY * heavyCount)}</TableCell>
                  <TableCell className="text-right text-muted-foreground tabular-nums align-top py-4">{formatCurrency(PHASE_1_COSTS.MEDIUM * mediumCount)}</TableCell>
                  <TableCell className="text-right text-muted-foreground tabular-nums align-top py-4">{formatCurrency(PHASE_1_COSTS.LIGHT * lightCount)}</TableCell>
                  <TableCell className="text-right font-medium pr-6 tabular-nums align-top py-4 text-blue-700">
                    {formatCurrency(phase1Total)}
                  </TableCell>
                </TableRow>

                {/* Phase 2 */}
                <TableRow className="group bg-muted/5">
                  <TableCell className="pl-6 align-top py-4">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 bg-emerald-100 text-emerald-700 font-bold text-xs px-2 py-0.5 rounded">PHASE 2</div>
                      <div>
                        <div className="font-semibold text-foreground">Land Recovery</div>
                        <div className="text-xs text-muted-foreground font-medium mt-0.5">Month 4-6</div>
                        <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed max-w-[180px]">
                          Land clearing, coffee/cocoa seeds (200/100/50), fertilizer subsidies, irrigation repair.
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground tabular-nums align-top py-4">{formatCurrency(PHASE_2_COSTS.HEAVY * heavyCount)}</TableCell>
                  <TableCell className="text-right text-muted-foreground tabular-nums align-top py-4">{formatCurrency(PHASE_2_COSTS.MEDIUM * mediumCount)}</TableCell>
                  <TableCell className="text-right text-muted-foreground tabular-nums align-top py-4">{formatCurrency(PHASE_2_COSTS.LIGHT * lightCount)}</TableCell>
                  <TableCell className="text-right font-medium pr-6 tabular-nums align-top py-4 text-emerald-700">
                    {formatCurrency(phase2Total)}
                  </TableCell>
                </TableRow>

                {/* Phase 3 */}
                <TableRow className="group">
                  <TableCell className="pl-6 align-top py-4">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 bg-amber-100 text-amber-700 font-bold text-xs px-2 py-0.5 rounded">PHASE 3</div>
                      <div>
                        <div className="font-semibold text-foreground">Economic Recovery</div>
                        <div className="text-xs text-muted-foreground font-medium mt-0.5">Month 7-12</div>
                        <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed max-w-[180px]">
                          Farming tools (sprayers, pumps), training, micro-finance capital (~Rp 1M), market access.
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground tabular-nums align-top py-4">{formatCurrency(PHASE_3_COSTS.HEAVY * heavyCount)}</TableCell>
                  <TableCell className="text-right text-muted-foreground tabular-nums align-top py-4">{formatCurrency(PHASE_3_COSTS.MEDIUM * mediumCount)}</TableCell>
                  <TableCell className="text-right text-muted-foreground tabular-nums align-top py-4">{formatCurrency(PHASE_3_COSTS.LIGHT * lightCount)}</TableCell>
                  <TableCell className="text-right font-medium pr-6 tabular-nums align-top py-4 text-amber-700">
                    {formatCurrency(phase3Total)}
                  </TableCell>
                </TableRow>

                {/* Totals */}
                <TableRow className="bg-muted/20 border-t-2 border-muted">
                  <TableCell className="font-bold pl-6 text-base py-4">Total Estimated Budget</TableCell>
                  <TableCell className="text-right font-bold text-muted-foreground tabular-nums py-4">
                    {formatCurrency((PHASE_1_COSTS.HEAVY + PHASE_2_COSTS.HEAVY + PHASE_3_COSTS.HEAVY) * heavyCount)}
                  </TableCell>
                  <TableCell className="text-right font-bold text-muted-foreground tabular-nums py-4">
                    {formatCurrency((PHASE_1_COSTS.MEDIUM + PHASE_2_COSTS.MEDIUM + PHASE_3_COSTS.MEDIUM) * mediumCount)}
                  </TableCell>
                  <TableCell className="text-right font-bold text-muted-foreground tabular-nums py-4">
                    {formatCurrency((PHASE_1_COSTS.LIGHT + PHASE_2_COSTS.LIGHT + PHASE_3_COSTS.LIGHT) * lightCount)}
                  </TableCell>
                  <TableCell className="text-right font-bold text-xl pr-6 text-primary tabular-nums py-4">
                    {formatCurrency(grandTotal)}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
          <CardFooter className="bg-muted/5 p-4 text-[11px] text-muted-foreground border-t flex flex-col items-start gap-1">
            <div className="flex items-center gap-2 mb-1">
              <Info className="size-3.5 text-blue-500" />
              <span className="font-semibold text-foreground">Basis of Calculation:</span>
            </div>
            <p>Estimates derived from "Estimasi Biaya Pemulihan Petani Kopi dan Kakao Aceh" (Standard Local Prices 2025).</p>
            <p>• <strong>Phase 1 (Basic):</strong> Rice Rp14.6k/kg, Oil Rp22k/L, Tent Rp500k (Heavy only).</p>
            <p>• <strong>Phase 2 (Land):</strong> Coffee/Cocoa Seeds Rp5k/unit, Fertilizer Rp90k/sack, Land Clearing Rp700k (Heavy).</p>
            <p>• <strong>Phase 3 (Economic):</strong> Tools Rp1.5M, Training Rp300k, Micro-finance Capital Rp1M (Heavy).</p>
          </CardFooter>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}
