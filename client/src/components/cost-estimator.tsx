import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Download, Calculator } from "lucide-react";
import { useState } from "react";
import { Plantation } from "@/lib/types";

interface CostEstimatorProps {
  plantations: Plantation[];
}

// Cost constants based on "Estimasi Biaya Pemulihan Petani Kopi & Kakao Terdampak Banjir Aceh" document
// Values are per farmer/plantation unit in IDR
const COSTS_PER_UNIT = {
  HEAVY: {
    BASIC: 2245000, // Rp 1.1225B / 500 farmers
    LAND: 1110000,  // Rp 555M / 500 farmers
    ECO: 810000,    // Rp 405M / 500 farmers
  },
  MEDIUM: {
    BASIC: 860000,  // Rp 215M / 250 farmers
    LAND: 1110000,  // Rp 277.5M / 250 farmers
    ECO: 810000,    // Rp 202.5M / 250 farmers
  },
  LIGHT: {
    BASIC: 313000,  // Rp 78.25M / 250 farmers
    LAND: 464000,   // Rp 116M / 250 farmers
    ECO: 420000,    // Rp 105M / 250 farmers
  }
};

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);
};

export function CostEstimator({ plantations }: CostEstimatorProps) {
  // Group by severity
  const heavyCount = plantations.filter(p => p.impact?.severity === 'high').length;
  const mediumCount = plantations.filter(p => p.impact?.severity === 'medium').length;
  const lightCount = plantations.filter(p => p.impact?.severity === 'low').length;

  // Calculate Totals
  const heavyTotal = (COSTS_PER_UNIT.HEAVY.BASIC + COSTS_PER_UNIT.HEAVY.LAND + COSTS_PER_UNIT.HEAVY.ECO) * heavyCount;
  const mediumTotal = (COSTS_PER_UNIT.MEDIUM.BASIC + COSTS_PER_UNIT.MEDIUM.LAND + COSTS_PER_UNIT.MEDIUM.ECO) * mediumCount;
  const lightTotal = (COSTS_PER_UNIT.LIGHT.BASIC + COSTS_PER_UNIT.LIGHT.LAND + COSTS_PER_UNIT.LIGHT.ECO) * lightCount;
  
  const grandTotal = heavyTotal + mediumTotal + lightTotal;

  return (
    <Card className="overflow-hidden border shadow-sm">
      <CardHeader className="bg-muted/30 pb-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-xl font-heading text-primary">Recovery Cost Estimation (2026)</CardTitle>
            <CardDescription>Projected budget based on damage severity analysis (Nov 2025 Event).</CardDescription>
          </div>
          <Button variant="outline" size="sm" className="gap-2 border-primary/20 text-primary hover:bg-primary/5">
            <Download className="size-4" />
            Export Plan
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[200px] pl-6">Cost Category</TableHead>
              <TableHead className="text-right text-red-600 font-medium">Heavy Impact <br/><span className="text-xs font-normal text-muted-foreground">({heavyCount} units)</span></TableHead>
              <TableHead className="text-right text-orange-600 font-medium">Medium Impact <br/><span className="text-xs font-normal text-muted-foreground">({mediumCount} units)</span></TableHead>
              <TableHead className="text-right text-yellow-600 font-medium">Light Impact <br/><span className="text-xs font-normal text-muted-foreground">({lightCount} units)</span></TableHead>
              <TableHead className="text-right pr-6 font-bold text-foreground">Subtotal</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="font-medium pl-6">
                <div>Basic Needs Support</div>
                <div className="text-xs text-muted-foreground font-normal">Food, water, shelter (3 months)</div>
              </TableCell>
              <TableCell className="text-right text-muted-foreground tabular-nums">{formatCurrency(COSTS_PER_UNIT.HEAVY.BASIC * heavyCount)}</TableCell>
              <TableCell className="text-right text-muted-foreground tabular-nums">{formatCurrency(COSTS_PER_UNIT.MEDIUM.BASIC * mediumCount)}</TableCell>
              <TableCell className="text-right text-muted-foreground tabular-nums">{formatCurrency(COSTS_PER_UNIT.LIGHT.BASIC * lightCount)}</TableCell>
              <TableCell className="text-right font-medium pr-6 tabular-nums">
                {formatCurrency((COSTS_PER_UNIT.HEAVY.BASIC * heavyCount) + (COSTS_PER_UNIT.MEDIUM.BASIC * mediumCount) + (COSTS_PER_UNIT.LIGHT.BASIC * lightCount))}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium pl-6">
                <div>Land Recovery</div>
                <div className="text-xs text-muted-foreground font-normal">Cleaning, seeds, fertilizer, irrigation</div>
              </TableCell>
              <TableCell className="text-right text-muted-foreground tabular-nums">{formatCurrency(COSTS_PER_UNIT.HEAVY.LAND * heavyCount)}</TableCell>
              <TableCell className="text-right text-muted-foreground tabular-nums">{formatCurrency(COSTS_PER_UNIT.MEDIUM.LAND * mediumCount)}</TableCell>
              <TableCell className="text-right text-muted-foreground tabular-nums">{formatCurrency(COSTS_PER_UNIT.LIGHT.LAND * lightCount)}</TableCell>
              <TableCell className="text-right font-medium pr-6 tabular-nums">
                {formatCurrency((COSTS_PER_UNIT.HEAVY.LAND * heavyCount) + (COSTS_PER_UNIT.MEDIUM.LAND * mediumCount) + (COSTS_PER_UNIT.LIGHT.LAND * lightCount))}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium pl-6">
                <div>Economic Recovery</div>
                <div className="text-xs text-muted-foreground font-normal">Tools, training, micro-finance</div>
              </TableCell>
              <TableCell className="text-right text-muted-foreground tabular-nums">{formatCurrency(COSTS_PER_UNIT.HEAVY.ECO * heavyCount)}</TableCell>
              <TableCell className="text-right text-muted-foreground tabular-nums">{formatCurrency(COSTS_PER_UNIT.MEDIUM.ECO * mediumCount)}</TableCell>
              <TableCell className="text-right text-muted-foreground tabular-nums">{formatCurrency(COSTS_PER_UNIT.LIGHT.ECO * lightCount)}</TableCell>
              <TableCell className="text-right font-medium pr-6 tabular-nums">
                {formatCurrency((COSTS_PER_UNIT.HEAVY.ECO * heavyCount) + (COSTS_PER_UNIT.MEDIUM.ECO * mediumCount) + (COSTS_PER_UNIT.LIGHT.ECO * lightCount))}
              </TableCell>
            </TableRow>
            <TableRow className="bg-muted/10 border-t-2">
              <TableCell className="font-bold pl-6 text-base">Grand Total Estimate</TableCell>
              <TableCell className="text-right font-bold text-red-700 tabular-nums">{formatCurrency(heavyTotal)}</TableCell>
              <TableCell className="text-right font-bold text-orange-700 tabular-nums">{formatCurrency(mediumTotal)}</TableCell>
              <TableCell className="text-right font-bold text-yellow-700 tabular-nums">{formatCurrency(lightTotal)}</TableCell>
              <TableCell className="text-right font-bold text-xl pr-6 text-primary tabular-nums">{formatCurrency(grandTotal)}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </CardContent>
      <CardFooter className="bg-muted/5 p-4 text-[11px] text-muted-foreground border-t flex flex-col items-start gap-1">
        <p><strong>Note:</strong> Estimates are based on standard local prices in Aceh (2025) and assume a 1-year recovery period.</p>
        <p>• Basic Needs: Rice, oil, sugar, water, emergency shelter (tents), sanitation, and tools.</p>
        <p>• Land Recovery: Labor for cleaning, replacement seeds (coffee/cocoa), subsidized fertilizer (NPK/Urea), and minor irrigation repairs.</p>
        <p>• Economic Recovery: Farm equipment replacement, training workshops, micro-finance capital, and marketing support.</p>
      </CardFooter>
    </Card>
  );
}
