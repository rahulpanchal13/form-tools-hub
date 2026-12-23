"use client";

import { useMemo, useState } from "react";
import { TrendingDown } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function ElasticityDemandCalculatorPage() {
  const [p1, setP1] = useState("100");
  const [q1, setQ1] = useState("500");
  const [p2, setP2] = useState("120");
  const [q2, setQ2] = useState("350");

  const result = useMemo(() => {
    const pr1 = Math.max(0.01, parseFloat(p1) || 100);
    const qu1 = Math.max(0, parseFloat(q1) || 500);
    const pr2 = Math.max(0.01, parseFloat(p2) || 120);
    const qu2 = Math.max(0, parseFloat(q2) || 350);

    const avgP = (pr1 + pr2) / 2;
    const avgQ = (qu1 + qu2) / 2;
    const pctDeltaP = avgP > 0 ? (pr2 - pr1) / avgP : 0;
    const pctDeltaQ = avgQ > 0 ? (qu2 - qu1) / avgQ : 0;

    if (Math.abs(pctDeltaP) < 1e-9) return null;

    const ped = pctDeltaQ / pctDeltaP;
    const absPed = Math.abs(ped);
    const classification =
      absPed > 1.01 ? "Elastic Demand (|Ed| > 1)" : absPed < 0.99 ? "Inelastic Demand (|Ed| < 1)" : "Unitary Elastic (|Ed| = 1)";

    return {
      ped: ped.toFixed(3),
      absPed: absPed.toFixed(3),
      classification,
      rev1: (pr1 * qu1).toFixed(0),
      rev2: (pr2 * qu2).toFixed(0),
    };
  }, [p1, q1, p2, q2]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Price Elasticity of Demand Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate Midpoint (Arc) Price Elasticity of Demand (<span className="font-mono">E_d = %ΔQ / %ΔP</span>) and Total Revenue change for Economics.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <TrendingDown className="h-4 w-4 text-primary" />
            Price &amp; Quantity Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Initial Price P₁ (₹)</label>
              <Input type="number" step="any" min={0.01} value={p1} onChange={(e) => setP1(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Initial Quantity Q₁</label>
              <Input type="number" step="any" min={0} value={q1} onChange={(e) => setQ1(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">New Price P₂ (₹)</label>
              <Input type="number" step="any" min={0.01} value={p2} onChange={(e) => setP2(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">New Quantity Q₂</label>
              <Input type="number" step="any" min={0} value={q2} onChange={(e) => setQ2(e.target.value)} />
            </div>
          </div>

          {result ? (
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-border bg-primary/10 p-4">
                <div className="text-xs text-muted-foreground">Arc Elasticity (E_d)</div>
                <div className="mt-1 text-2xl font-extrabold text-primary">{result.ped}</div>
                <div className="text-xs text-muted-foreground">|E_d| = {result.absPed}</div>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <div className="text-xs text-muted-foreground">Classification</div>
                <div className="mt-1 text-sm font-extrabold text-foreground">{result.classification}</div>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <div className="text-xs text-muted-foreground">Total Revenue (P × Q)</div>
                <div className="mt-1 text-sm font-extrabold text-foreground">
                  ₹{result.rev1} → ₹{result.rev2}
                </div>
              </div>
            </div>
          ) : (
            <p className="text-xs text-destructive">P₁ and P₂ must be different.</p>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="elasticity-demand-calculator"
        title="How to Calculate Price Elasticity of Demand"
        steps={[
          "Enter Initial Price P₁ & Quantity Q₁, and New Price P₂ & Quantity Q₂.",
          "Uses the Midpoint (Arc) formula for symmetric results.",
          "Check |E_d| classification and Total Revenue impact.",
        ]}
        faqs={[
          {
            question: "What does |E_d| > 1 mean?",
            answer: "Demand is Elastic—quantity demanded changes by a larger percentage than price.",
          },
          {
            question: "Why is Midpoint formula preferred?",
            answer: "It gives the same elasticity whether price increases from P₁ to P₂ or decreases from P₂ to P₁.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/breakeven-calculator", label: "Break-Even Point Calc" },
          { href: "/tools/cagr-roi-calculator", label: "CAGR, ROI & Rule of 72" },
          { href: "/tools/gst-calculator", label: "GST Tax Splitter" },
        ]}
      />
    </div>
  );
}
