import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Download, Calculator } from "lucide-react";
import { useState } from "react";
import { Plantation } from "@/lib/types";

interface CostEstimatorProps {
  plantations: Plantation[];
}

// Cost constants from PDF (Simulated in IDR)
const COSTS = {
  HEAVY: {
    BASIC: 2831500, // ~1.4B / 500 farmers
    LAND: 1110000,  // ~555M / 500 farmers
    ECO: 810000,    // ~405M / 500 farmers
  },
  MEDIUM: {
    BASIC: 860000,  // ~215M / 250 farmers
    LAND: 1110000,  // ~277.5M / 250 farmers
    ECO: 810000,    // ~202.5M / 250 farmers
  },
  LIGHT: {
    BASIC: 313000,  // ~78M / 250 farmers
    LAND: 464000,   // ~116M / 250 farmers
    ECO: 420000,    // ~105M / 250 farmers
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
  const heavyTotal = (COSTS.HEAVY.BASIC + COSTS.HEAVY.LAND + COSTS.HEAVY.ECO) * heavyCount;
  const mediumTotal = (COSTS.MEDIUM.BASIC + COSTS.MEDIUM.LAND + COSTS.MEDIUM.ECO) * mediumCount;
  const lightTotal = (COSTS.LIGHT.BASIC + COSTS.LIGHT.LAND + COSTS.LIGHT.ECO) * lightCount;
  
  const grandTotal = heavyTotal + mediumTotal + lightTotal;

  return (
    <Card className="overflow-hidden">
      <CardHeader className="bg-muted/30">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Recovery Cost Estimation (2026)</CardTitle>
            <CardDescription>Estimated budget required for 1-year recovery plan based on damage severity.</CardDescription>
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="size-4" />
            Export PDF
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Heavy ({heavyCount})</TableHead>
              <TableHead className="text-right">Medium ({mediumCount})</TableHead>
              <TableHead className="text-right">Light ({lightCount})</TableHead>
              <TableHead className="text-right font-bold">Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="font-medium">Basic Needs (3 Months)</TableCell>
              <TableCell className="text-right text-muted-foreground">{formatCurrency(COSTS.HEAVY.BASIC * heavyCount)}</TableCell>
              <TableCell className="text-right text-muted-foreground">{formatCurrency(COSTS.MEDIUM.BASIC * mediumCount)}</TableCell>
              <TableCell className="text-right text-muted-foreground">{formatCurrency(COSTS.LIGHT.BASIC * lightCount)}</TableCell>
              <TableCell className="text-right font-semibold">
                {formatCurrency((COSTS.HEAVY.BASIC * heavyCount) + (COSTS.MEDIUM.BASIC * mediumCount) + (COSTS.LIGHT.BASIC * lightCount))}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Land Recovery</TableCell>
              <TableCell className="text-right text-muted-foreground">{formatCurrency(COSTS.HEAVY.LAND * heavyCount)}</TableCell>
              <TableCell className="text-right text-muted-foreground">{formatCurrency(COSTS.MEDIUM.LAND * mediumCount)}</TableCell>
              <TableCell className="text-right text-muted-foreground">{formatCurrency(COSTS.LIGHT.LAND * lightCount)}</TableCell>
              <TableCell className="text-right font-semibold">
                {formatCurrency((COSTS.HEAVY.LAND * heavyCount) + (COSTS.MEDIUM.LAND * mediumCount) + (COSTS.LIGHT.LAND * lightCount))}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Economic Recovery</TableCell>
              <TableCell className="text-right text-muted-foreground">{formatCurrency(COSTS.HEAVY.ECO * heavyCount)}</TableCell>
              <TableCell className="text-right text-muted-foreground">{formatCurrency(COSTS.MEDIUM.ECO * mediumCount)}</TableCell>
              <TableCell className="text-right text-muted-foreground">{formatCurrency(COSTS.LIGHT.ECO * lightCount)}</TableCell>
              <TableCell className="text-right font-semibold">
                {formatCurrency((COSTS.HEAVY.ECO * heavyCount) + (COSTS.MEDIUM.ECO * mediumCount) + (COSTS.LIGHT.ECO * lightCount))}
              </TableCell>
            </TableRow>
            <TableRow className="bg-muted/20">
              <TableCell className="font-bold">Grand Total</TableCell>
              <TableCell className="text-right font-bold text-red-600">{formatCurrency(heavyTotal)}</TableCell>
              <TableCell className="text-right font-bold text-orange-600">{formatCurrency(mediumTotal)}</TableCell>
              <TableCell className="text-right font-bold text-yellow-600">{formatCurrency(lightTotal)}</TableCell>
              <TableCell className="text-right font-bold text-xl">{formatCurrency(grandTotal)}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </CardContent>
      <CardFooter className="bg-muted/10 p-4 text-xs text-muted-foreground">
        *Estimates based on standard prices in Aceh (2025). Includes labor, seeds, fertilizer, and basic needs support for 3 months.
      </CardFooter>
    </Card>
  );
}
