"use client";

import { useMemo, useState } from "react";
import { TrendingUp } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function BreakevenCalculatorPage() {
  const [fixedCost, setFixedCost] = useState("50000");
  const [variableCost, setVariableCost] = useState("120");
  const [sellingPrice, setSellingPrice] = useState("200");
  const [expectedUnits, setExpectedUnits] = useState("900");

  const result = useMemo(() => {
    const fc = Math.max(0, parseFloat(fixedCost) || 0);
    const vc = Math.max(0, parseFloat(variableCost) || 0);
    const sp = Math.max(0, parseFloat(sellingPrice) || 0);
    const units = Math.max(0, parseFloat(expectedUnits) || 0);

    const contrib = sp - vc;
    const contribRatio = sp > 0 ? (contrib / sp) * 100 : 0;
    const bepUnits = contrib > 0 ? Math.ceil(fc / contrib) : null;
    const bepRevenue = bepUnits !== null ? bepUnits * sp : null;
    const netProfit = units * contrib - fc;

    return {
      contrib: contrib.toFixed(2),
      contribRatio: contribRatio.toFixed(1),
      bepUnits,
      bepRevenue: bepRevenue !== null ? bepRevenue.toFixed(0) : "N/A",
      netProfit: netProfit.toFixed(0),
    };
  }, [fixedCost, variableCost, sellingPrice, expectedUnits]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Break-Even Point &amp; Profit Margin Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate Break-Even Units, Break-Even Sales Revenue, Contribution Margin, and Net Profit for B.Com, BBA, MBA, and Cost Accounting.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <TrendingUp className="h-4 w-4 text-primary" />
            Cost &amp; Pricing Inputs (₹)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Total Fixed Cost (₹)</label>
              <Input type="number" min={0} value={fixedCost} onChange={(e) => setFixedCost(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Variable Cost / Unit (₹)</label>
              <Input type="number" min={0} value={variableCost} onChange={(e) => setVariableCost(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Selling Price / Unit (₹)</label>
              <Input type="number" min={0} value={sellingPrice} onChange={(e) => setSellingPrice(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Expected Sales (Units)</label>
              <Input type="number" min={0} value={expectedUnits} onChange={(e) => setExpectedUnits(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Break-Even Units</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">
                {result.bepUnits !== null ? `${result.bepUnits} units` : "Invalid (SP ≤ VC)"}
              </div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Break-Even Revenue</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">₹{result.bepRevenue}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Contribution / Unit</div>
              <div className="mt-1 text-xl font-extrabold text-foreground">
                ₹{result.contrib} ({result.contribRatio}%)
              </div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Profit / Loss at Target</div>
              <div
                className={`mt-1 text-2xl font-extrabold ${
                  parseFloat(result.netProfit) >= 0
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-destructive"
                }`}
              >
                ₹{result.netProfit}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="breakeven-calculator"
        title="How to Calculate Break-Even Point"
        steps={[
          "Enter Total Fixed Cost (rent, salaries), Variable Cost per Unit, and Selling Price per Unit.",
          "Optionally enter Expected Sales Volume to estimate Profit or Loss.",
          "Read Break-Even Units = Fixed Cost / (Selling Price − Variable Cost).",
        ]}
        faqs={[
          {
            question: "What is Contribution Margin?",
            answer: "Contribution Margin = Selling Price − Variable Cost per unit.",
          },
          {
            question: "What happens if Selling Price ≤ Variable Cost?",
            answer: "You lose money on every unit sold, so break-even is impossible.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/depreciation-calculator", label: "Depreciation (SLM & WDV)" },
          { href: "/tools/gst-calculator", label: "GST Tax Splitter" },
          { href: "/tools/sip-calculator", label: "SIP & Compound Interest" },
        ]}
      />
    </div>
  );
}
