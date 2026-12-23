"use client";

import { useMemo, useState } from "react";
import { Briefcase } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function WorkingCapitalCalculatorPage() {
  const [currentAssets, setCurrentAssets] = useState("450000");
  const [inventory, setInventory] = useState("120000");
  const [currentLiabilities, setCurrentLiabilities] = useState("250000");

  const [dio, setDio] = useState("45");
  const [dso, setDso] = useState("30");
  const [dpo, setDpo] = useState("25");

  const result = useMemo(() => {
    const ca = Math.max(0, parseFloat(currentAssets) || 0);
    const inv = Math.max(0, parseFloat(inventory) || 0);
    const cl = Math.max(0, parseFloat(currentLiabilities) || 0);

    const nwc = ca - cl;
    const currentRatio = cl > 0 ? (ca / cl).toFixed(2) : "∞";
    const quickRatio = cl > 0 ? (Math.max(0, ca - inv) / cl).toFixed(2) : "∞";

    const vDio = parseFloat(dio) || 0;
    const vDso = parseFloat(dso) || 0;
    const vDpo = parseFloat(dpo) || 0;
    const ccc = vDio + vDso - vDpo;

    return {
      nwc: nwc.toLocaleString("en-IN"),
      currentRatio,
      quickRatio,
      ccc: ccc.toFixed(1),
    };
  }, [currentAssets, inventory, currentLiabilities, dio, dso, dpo]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Working Capital &amp; Cash Conversion Cycle Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Net Working Capital, Liquidity Ratios, and Cash Conversion Cycle (<span className="font-mono">DIO + DSO − DPO</span>).
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Briefcase className="h-4 w-4 text-primary" />
              1. Balance Sheet Inputs (₹)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Current Assets (₹)</label>
              <Input type="number" min={0} value={currentAssets} onChange={(e) => setCurrentAssets(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Inventory / Stock (₹)</label>
              <Input type="number" min={0} value={inventory} onChange={(e) => setInventory(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Current Liabilities (₹)</label>
              <Input type="number" min={0} value={currentLiabilities} onChange={(e) => setCurrentLiabilities(e.target.value)} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">2. Operating Cycle Days</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">DIO (Days)</label>
                <Input type="number" min={0} value={dio} onChange={(e) => setDio(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">DSO (Days)</label>
                <Input type="number" min={0} value={dso} onChange={(e) => setDso(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">DPO (Days)</label>
                <Input type="number" min={0} value={dpo} onChange={(e) => setDpo(e.target.value)} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="rounded-xl border border-border bg-primary/10 p-3">
                <div className="text-xs text-muted-foreground">Net Working Capital</div>
                <div className="text-lg font-extrabold text-primary">₹{result.nwc}</div>
              </div>
              <div className="rounded-xl border border-border bg-primary/10 p-3">
                <div className="text-xs text-muted-foreground">Cash Conversion Cycle</div>
                <div className="text-lg font-extrabold text-primary">{result.ccc} days</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Current Ratio</div>
                <div className="font-bold text-foreground">{result.currentRatio} : 1</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Quick Ratio</div>
                <div className="font-bold text-foreground">{result.quickRatio} : 1</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="working-capital-calculator"
        title="How to Analyze Working Capital & Cash Conversion Cycle"
        steps={[
          "Enter Current Assets, Inventory, and Current Liabilities to compute Net Working Capital and Liquidity Ratios.",
          "Enter Days Inventory Outstanding (DIO), Days Sales Outstanding (DSO), and Days Payable Outstanding (DPO) for CCC.",
        ]}
        faqs={[
          {
            question: "What is an ideal Current Ratio?",
            answer: "Traditionally 2:1 is considered a healthy benchmark, while Quick Ratio excludes inventory to test immediate liquidity.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/break-even-roas-calculator", label: "Break-Even & ROAS Calculator" },
          { href: "/tools/income-tax-estimator", label: "India New-Regime Income Tax Estimator" },
        ]}
      />
    </div>
  );
}
