import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Download, Info, ChevronDown, ChevronUp } from "lucide-react";
import { Plantation } from "@/lib/types";
import { useState } from "react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { RecoveryCostCalculator } from "@/lib/cost-calculator";

interface CostEstimatorProps {
  plantations: Plantation[];
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);
};

export function CostEstimator({ plantations }: CostEstimatorProps) {
  const [isOpen, setIsOpen] = useState(true);
  const calculator = new RecoveryCostCalculator(plantations);
  const phases = calculator.getRecoveryPhases();
  const grandTotal = calculator.getGrandTotal();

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
                  <TableHead className="w-[400px] pl-6">Recovery Phase Details</TableHead>
                  <TableHead className="text-right pr-6 font-bold text-foreground">Estimated Cost</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {phases.map((phase) => (
                  <TableRow key={phase.id} className={`group ${phase.id % 2 === 0 ? 'bg-muted/5' : ''}`}>
                    <TableCell className="pl-6 align-top py-4">
                      <div className="flex items-start gap-3">
                        <div className={`mt-0.5 ${phase.bgColor} ${phase.textColor} font-bold text-xs px-2 py-0.5 rounded uppercase`}>
                          PHASE {phase.id}
                        </div>
                        <div>
                          <div className="font-semibold text-foreground">{phase.name}</div>
                          <div className="text-xs text-muted-foreground font-medium mt-0.5">{phase.duration}</div>
                          <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed max-w-[300px]">
                            {phase.description}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className={`text-right font-medium pr-6 tabular-nums align-top py-4 ${phase.textColor}`}>
                      {formatCurrency(phase.totalCost)}
                    </TableCell>
                  </TableRow>
                ))}

                {/* Totals */}
                <TableRow className="bg-muted/20 border-t-2 border-muted">
                  <TableCell className="font-bold pl-6 text-base py-4">Total Estimated Budget</TableCell>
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
            <p>Costs are calculated based on affected area (Ha) and severity level, aggregated into recovery phases.</p>
          </CardFooter>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}
