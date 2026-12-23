"use client";

import { useMemo, useState } from "react";
import { PieChart } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function CompositeBreakevenCalculatorPage() {
  const [fixedCost, setFixedCost] = useState("240000");

  const [sp1, setSp1] = useState("100");
  const [vc1, setVc1] = useState("60");
  const [mix1, setMix1] = useState("60"); // %

  const [sp2, setSp2] = useState("150");
  const [vc2, setVc2] = useState("90");

  const res = useMemo(() => {
    const fc = Math.max(0, parseFloat(fixedCost) || 0);
    const m1 = Math.min(100, Math.max(0, parseFloat(mix1) || 0)) / 100;
    const m2 = 1 - m1;

    const cm1 = (parseFloat(sp1) || 0) - (parseFloat(vc1) || 0);
    const cm2 = (parseFloat(sp2) || 0) - (parseFloat(vc2) || 0);
    const weightedCm = m1 * cm1 + m2 * cm2;

    const totalBepUnits = weightedCm > 0 ? Math.ceil(fc / weightedCm) : 0;
    const unitsA = Math.round(totalBepUnits * m1);
    const unitsB = Math.max(0, totalBepUnits - unitsA);

    return {
      mix2: (m2 * 100).toFixed(0),
      weightedCm: weightedCm.toFixed(2),
      totalBepUnits: totalBepUnits.toLocaleString("en-IN"),
      unitsA: unitsA.toLocaleString("en-IN"),
      unitsB: unitsB.toLocaleString("en-IN"),
    };
  }, [fixedCost, sp1, vc1, mix1, sp2, vc2]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Multi-Product Composite Break-Even Calc
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate Weighted Contribution Margin and Composite Break-Even Units for a 2-product sales mix.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <PieChart className="h-4 w-4 text-primary" />
            Fixed Cost &amp; Product Mix
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="max-w-xs space-y-1">
            <label className="text-xs text-muted-foreground">Total Fixed Cost (₹)</label>
            <Input type="number" min={0} value={fixedCost} onChange={(e) => setFixedCost(e.target.value)} />
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Product A Selling Price (₹)</label>
              <Input type="number" value={sp1} onChange={(e) => setSp1(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Product A Variable Cost (₹)</label>
              <Input type="number" value={vc1} onChange={(e) => setVc1(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Product A Mix % (B = {res.mix2}%)</label>
              <Input type="number" min={0} max={100} value={mix1} onChange={(e) => setMix1(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Product B Selling Price (₹)</label>
              <Input type="number" value={sp2} onChange={(e) => setSp2(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Product B Variable Cost (₹)</label>
              <Input type="number" value={vc2} onChange={(e) => setVc2(e.target.value)} />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-primary/10 p-4">
          <div className="text-xs text-muted-foreground">Composite Break-Even</div>
          <div className="text-2xl font-extrabold text-primary">{res.totalBepUnits} units</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Weighted Contribution/Unit</div>
          <div className="text-2xl font-extrabold text-foreground">₹{res.weightedCm}</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Split (Product A / B)</div>
          <div className="text-lg font-extrabold text-foreground">
            {res.unitsA} / {res.unitsB}
          </div>
        </div>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="composite-breakeven-calculator"
        title="How Multi-Product Break-Even Works"
        steps={[
          "Compute each product's unit contribution (SP − VC) and multiply by its sales mix weight.",
          "Divide Total Fixed Cost by Weighted Average Contribution Margin.",
        ]}
        faqs={[
          {
            question: "What if the sales mix shifts toward the higher-margin product?",
            answer: "Weighted contribution increases and composite break-even units drop.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/breakeven-calculator", label: "Single-Product Break-Even & ROAS" },
          { href: "/tools/cost-sheet-builder", label: "Cost Sheet & COGS Builder" },
        ]}
      />
    </div>
  );
}
