"use client";

import { useMemo, useState } from "react";
import { Coins } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function AnnuityPvFvCalculatorPage() {
  const [pmt, setPmt] = useState("10000");
  const [ratePct, setRatePct] = useState("8");
  const [periods, setPeriods] = useState("10");

  const result = useMemo(() => {
    const p = Math.max(0, parseFloat(pmt) || 0);
    const r = Math.max(0, parseFloat(ratePct) || 0) / 100;
    const n = Math.max(1, parseInt(periods, 10) || 1);

    const pvOrd = r > 0 ? p * ((1 - Math.pow(1 + r, -n)) / r) : p * n;
    const fvOrd = r > 0 ? p * ((Math.pow(1 + r, n) - 1) / r) : p * n;
    const pvDue = pvOrd * (1 + r);
    const fvDue = fvOrd * (1 + r);

    return {
      pvOrd: Math.round(pvOrd).toLocaleString("en-IN"),
      fvOrd: Math.round(fvOrd).toLocaleString("en-IN"),
      pvDue: Math.round(pvDue).toLocaleString("en-IN"),
      fvDue: Math.round(fvDue).toLocaleString("en-IN"),
    };
  }, [pmt, ratePct, periods]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Annuity PV &amp; FV (Ordinary vs Due) Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Present Value and Future Value for end-of-period (Ordinary) and start-of-period (Annuity Due) cash flows.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Coins className="h-4 w-4 text-primary" />
            Annuity Parameters
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Periodic Payment PMT (₹)</label>
            <Input type="number" min={0} value={pmt} onChange={(e) => setPmt(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Rate per Period (%)</label>
            <Input type="number" min={0} step="0.25" value={ratePct} onChange={(e) => setRatePct(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Number of Periods (n)</label>
            <Input type="number" min={1} value={periods} onChange={(e) => setPeriods(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-primary/10 p-4">
          <div className="text-xs text-muted-foreground">Ordinary Annuity (End of Period)</div>
          <div className="mt-1 text-lg font-extrabold text-primary">PV: ₹{result.pvOrd}</div>
          <div className="text-lg font-extrabold text-foreground">FV: ₹{result.fvOrd}</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Annuity Due (Beginning of Period)</div>
          <div className="mt-1 text-lg font-extrabold text-primary">PV: ₹{result.pvDue}</div>
          <div className="text-lg font-extrabold text-foreground">FV: ₹{result.fvDue}</div>
        </div>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="annuity-pv-fv-calculator"
        title="Ordinary Annuity vs Annuity Due"
        steps={[
          "Enter recurring payment PMT, interest rate per period %, and total periods n.",
          "Annuity Due multiplies Ordinary Annuity values by (1 + r) since each payment occurs one period earlier.",
        ]}
        faqs={[
          {
            question: "Which has a higher Present Value: Ordinary or Due?",
            answer: "Annuity Due always has a higher PV and FV (for r > 0) because payments happen sooner.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/npv-pv-calculator", label: "NPV & Present Value Calculator" },
          { href: "/tools/ear-compound-calculator", label: "Nominal vs Effective Rate (EAR)" },
        ]}
      />
    </div>
  );
}
