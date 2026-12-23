"use client";

import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type Method = "slm" | "wdv";

export default function DepreciationCalculatorPage() {
  const [method, setMethod] = useState<Method>("slm");
  const [cost, setCost] = useState("100000");
  const [salvage, setSalvage] = useState("10000");
  const [years, setYears] = useState("5");
  const [wdvRate, setWdvRate] = useState("20");

  const schedule = useMemo(() => {
    const c = Math.max(0, parseFloat(cost) || 0);
    const s = Math.max(0, parseFloat(salvage) || 0);
    const n = Math.min(20, Math.max(1, parseInt(years, 10) || 5));
    const rate = Math.min(100, Math.max(0, parseFloat(wdvRate) || 20)) / 100;

    const rows: { year: number; opening: string; dep: string; closing: string }[] = [];
    let book = c;
    const slmDep = Math.max(0, (c - s) / n);

    for (let yr = 1; yr <= n; yr++) {
      const opening = book;
      const dep = method === "slm" ? slmDep : opening * rate;
      const closing = Math.max(0, opening - dep);
      rows.push({
        year: yr,
        opening: opening.toFixed(0),
        dep: dep.toFixed(0),
        closing: closing.toFixed(0),
      });
      book = closing;
    }

    return rows;
  }, [method, cost, salvage, years, wdvRate]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Depreciation (SLM &amp; WDV) Accounting Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Build a complete year-by-year Asset Depreciation Schedule using Straight-Line Method (SLM) or Written Down Value (WDV).
        </p>
      </div>

      <div className="flex gap-2">
        <Button type="button" variant={method === "slm" ? "default" : "outline"} onClick={() => setMethod("slm")}>
          Straight-Line Method (SLM)
        </Button>
        <Button type="button" variant={method === "wdv" ? "default" : "outline"} onClick={() => setMethod("wdv")}>
          Written Down Value (WDV %)
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Calculator className="h-4 w-4 text-primary" />
            Asset &amp; Schedule Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Asset Cost (₹)</label>
              <Input type="number" min={0} value={cost} onChange={(e) => setCost(e.target.value)} />
            </div>
            {method === "slm" ? (
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Scrap / Salvage Value (₹)</label>
                <Input type="number" min={0} value={salvage} onChange={(e) => setSalvage(e.target.value)} />
              </div>
            ) : (
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">WDV Depreciation Rate (%)</label>
                <Input type="number" min={0} max={100} value={wdvRate} onChange={(e) => setWdvRate(e.target.value)} />
              </div>
            )}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Useful Life (Years)</label>
              <Input type="number" min={1} max={20} value={years} onChange={(e) => setYears(e.target.value)} />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="py-2 pr-3">Year</th>
                  <th className="py-2 pr-3">Opening Value (₹)</th>
                  <th className="py-2 pr-3">Depreciation (₹)</th>
                  <th className="py-2">Closing Value (₹)</th>
                </tr>
              </thead>
              <tbody>
                {schedule.map((r) => (
                  <tr key={r.year} className="border-b border-border/60">
                    <td className="py-2.5 pr-3 font-bold">Year {r.year}</td>
                    <td className="py-2.5 pr-3 font-mono">₹{r.opening}</td>
                    <td className="py-2.5 pr-3 font-mono text-destructive">−₹{r.dep}</td>
                    <td className="py-2.5 font-mono font-bold text-primary">₹{r.closing}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="depreciation-calculator"
        title="How to Calculate SLM & WDV Depreciation"
        steps={[
          "Select Straight-Line Method (SLM) or Written Down Value (WDV %).",
          "Enter Asset Cost, Scrap Value (or WDV Rate %), and Useful Life in years.",
          "Inspect the complete year-by-year Opening, Depreciation, and Closing Balance table.",
        ]}
        faqs={[
          {
            question: "What is the formula for SLM Depreciation?",
            answer: "Annual Depreciation = (Cost of Asset − Scrap Value) / Useful Life.",
          },
          {
            question: "Why does WDV depreciation decrease every year?",
            answer: "Because WDV applies a fixed percentage to the reducing opening book value each year.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/breakeven-calculator", label: "Break-Even Point Calc" },
          { href: "/tools/gst-calculator", label: "GST Tax Splitter" },
          { href: "/tools/education-loan-emi", label: "Education Loan EMI" },
        ]}
      />
    </div>
  );
}
