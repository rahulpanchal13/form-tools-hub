"use client";

import { useMemo, useState } from "react";
import { Scale } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function MarketSurplusCalculatorPage() {
  // Demand: P = a - bQ ; Supply: P = c + dQ
  const [aVal, setAVal] = useState("100");
  const [bVal, setBVal] = useState("2");
  const [cVal, setCVal] = useState("10");
  const [dVal, setDVal] = useState("1");

  const result = useMemo(() => {
    const a = parseFloat(aVal) || 0;
    const b = Math.max(0.01, parseFloat(bVal) || 1);
    const c = parseFloat(cVal) || 0;
    const d = Math.max(0.01, parseFloat(dVal) || 1);

    const qStar = Math.max(0, (a - c) / (b + d));
    const pStar = a - b * qStar;
    const cs = 0.5 * (a - pStar) * qStar;
    const ps = 0.5 * (pStar - c) * qStar;

    return {
      qStar: qStar.toFixed(2),
      pStar: pStar.toFixed(2),
      cs: cs.toFixed(2),
      ps: ps.toFixed(2),
      total: (cs + ps).toFixed(2),
    };
  }, [aVal, bVal, cVal, dVal]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Market Equilibrium &amp; Surplus Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Solve Demand <span className="font-mono">P = a − bQ</span> and Supply <span className="font-mono">P = c + dQ</span> for <span className="font-mono">(P*, Q*)</span>, Consumer &amp; Producer Surplus.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Scale className="h-4 w-4 text-primary" />
              Demand &amp; Supply Curves
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Demand Intercept (a)</label>
              <Input type="number" value={aVal} onChange={(e) => setAVal(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Demand Slope (b)</label>
              <Input type="number" min={0.01} value={bVal} onChange={(e) => setBVal(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Supply Intercept (c)</label>
              <Input type="number" value={cVal} onChange={(e) => setCVal(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Supply Slope (d)</label>
              <Input type="number" min={0.01} value={dVal} onChange={(e) => setDVal(e.target.value)} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Equilibrium &amp; Welfare</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Equilibrium (P*, Q*)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">
                P* = {result.pStar} | Q* = {result.qStar}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-sm">
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-[11px] text-muted-foreground">Consumer Surplus</div>
                <div className="font-bold text-foreground">{result.cs}</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-[11px] text-muted-foreground">Producer Surplus</div>
                <div className="font-bold text-foreground">{result.ps}</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-[11px] text-muted-foreground">Total Surplus</div>
                <div className="font-bold text-primary">{result.total}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="market-surplus-calculator"
        title="How Consumer & Producer Surplus Are Computed"
        steps={[
          "Enter Demand (P = a − bQ) and Supply (P = c + dQ) parameters.",
          "Equilibrium occurs where Demand = Supply; surpluses equal the triangle areas above/below P*.",
        ]}
        faqs={[
          {
            question: "What is Total Social Surplus?",
            answer: "Total Surplus = Consumer Surplus + Producer Surplus, maximized at competitive equilibrium.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/elasticity-demand-calculator", label: "Price Elasticity of Demand Calc" },
          { href: "/tools/cost-sheet-builder", label: "Cost Sheet & COGS Builder" },
        ]}
      />
    </div>
  );
}
