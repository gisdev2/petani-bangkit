import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Heart, ArrowRight, CheckCircle2, TrendingUp } from "lucide-react";
import { useState, useEffect } from "react";

// Mock data for donation simulation
const TARGET_AMOUNT = 3500000000; // 3.5 Billion IDR Target
const RAISED_AMOUNT = 1250000000; // 1.25 Billion IDR Raised
const DISBURSED_AMOUNT = 850000000; // 850 Million IDR Disbursed

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);
};

export function DonationTracker() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setProgress((RAISED_AMOUNT / TARGET_AMOUNT) * 100), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Card className="border-emerald-100 shadow-md bg-emerald-50/30 overflow-hidden">
      <CardHeader className="pb-3 border-b border-emerald-100 bg-emerald-50/50">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-emerald-900 flex items-center gap-2 text-lg">
              <Heart className="size-5 fill-emerald-600 text-emerald-600" />
              Recovery Fund
            </CardTitle>
            <CardDescription className="text-emerald-700/80">
              Support affected farmers directly.
            </CardDescription>
          </div>
          <div className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2 py-1 rounded-full border border-emerald-200">
            Open for Donations
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-5 pt-5">
        
        {/* Progress Section */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="font-medium text-muted-foreground">Raised so far</span>
            <span className="font-bold text-emerald-700">{Math.round((RAISED_AMOUNT / TARGET_AMOUNT) * 100)}%</span>
          </div>
          <Progress value={progress} className="h-3 bg-emerald-200" />
          <div className="flex justify-between items-end pt-1">
            <div>
               <p className="text-2xl font-bold text-emerald-900">{formatCurrency(RAISED_AMOUNT)}</p>
               <p className="text-xs text-muted-foreground">of {formatCurrency(TARGET_AMOUNT)} goal</p>
            </div>
          </div>
        </div>

        {/* Transparency Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/60 p-3 rounded-lg border border-emerald-100/50">
            <div className="flex items-center gap-1.5 mb-1 text-emerald-800">
              <CheckCircle2 className="size-3.5" />
              <span className="text-xs font-semibold uppercase tracking-wider">Disbursed</span>
            </div>
            <p className="text-sm font-bold text-foreground">{formatCurrency(DISBURSED_AMOUNT)}</p>
            <p className="text-[10px] text-muted-foreground leading-tight mt-0.5">Distributed to 420 farmers</p>
          </div>
          
          <div className="bg-white/60 p-3 rounded-lg border border-emerald-100/50">
            <div className="flex items-center gap-1.5 mb-1 text-blue-800">
              <TrendingUp className="size-3.5" />
              <span className="text-xs font-semibold uppercase tracking-wider">Pending</span>
            </div>
            <p className="text-sm font-bold text-foreground">{formatCurrency(RAISED_AMOUNT - DISBURSED_AMOUNT)}</p>
            <p className="text-[10px] text-muted-foreground leading-tight mt-0.5">Allocated for next batch</p>
          </div>
        </div>

      </CardContent>
      
      <CardFooter className="pt-0 pb-5">
        <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-md shadow-emerald-200 h-11">
          Donate Now <ArrowRight className="ml-2 size-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
