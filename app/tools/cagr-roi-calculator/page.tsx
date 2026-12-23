"use client";

import { useMemo, useState } from "react";
import { TrendingUp } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function CagrRoiCalculatorPage() {
  const [initialVal, setInitialVal] = useState("100000");
  const [finalVal, setFinalVal] = useState("175000");
  const [years, setYears] = useState("5");

  const result = useMemo(() => {
    const pv = Math.max(0.01, parseFloat(initialVal) || 1);
    const fv = Math.max(0, parseFloat(finalVal) || 0);
    const n = Math.max(0.1, parseFloat(years) || 1);

    const roiPct = ((fv - pv) / pv) * 100;
    const cagrPct = (Math.pow(fv / pv, 1 / n) - 1) * 100;
    const doublingYears = cagrPct > 0 ? (72 / cagrPct).toFixed(1) : "N/A";

    return {
      gain: (fv - pv).toFixed(0),
      roiPct: roiPct.toFixed(2),
      cagrPct: cagrPct.toFixed(2),
      doublingYears,
    };
  }, [initialVal, finalVal, years]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          CAGR, ROI &amp; Rule of 72 Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Compound Annual Growth Rate (<span className="font-mono">CAGR</span>), Absolute ROI %, and Rule-of-72 Doubling Time for Finance &amp; Management.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <TrendingUp className="h-4 w-4 text-primary" />
            Investment Values
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Initial Value (₹)</label>
              <Input type="number" step="any" min={1} value={initialVal} onChange={(e) => setInitialVal(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Final Value (₹)</label>
              <Input type="number" step="any" min={0} value={finalVal} onChange={(e) => setFinalVal(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Duration (Years)</label>
              <Input type="number" step="any" min={0.1} value={years} onChange={(e) => setYears(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Annualized CAGR</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.cagrPct}%</div>
              <div className="text-xs text-muted-foreground">Rule of 72: ~{result.doublingYears} yrs to 2×</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Absolute ROI %</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.roiPct}%</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Net Gain / Loss</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">₹{result.gain}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="cagr-roi-calculator"
        title="How to Calculate CAGR & ROI"
        steps={[
          "Enter Initial Investment, Final Value, and Duration in Years.",
          "Read Annualized CAGR %, Absolute ROI %, and Rule-of-72 Doubling Years.",
        ]}
        faqs={[
          {
            question: "What is the Rule of 72?",
            answer: "Divide 72 by your annual return % (CAGR) to estimate how many years it takes to double your money.",
          },
          {
            question: "Can I also plan monthly SIP investments?",
            answer: "Yes, use our SIP & Compound Interest Calculator.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/sip-calculator", label: "SIP & Compound Interest" },
          { href: "/tools/college-fee-planner", label: "College Fee Inflation Planner" },
          { href: "/tools/breakeven-calculator", label: "Break-Even Point Calc" },
        ]}
      />
    </div>
  );
}
