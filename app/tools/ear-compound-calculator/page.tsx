"use client";

import { useMemo, useState } from "react";
import { Percent } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function EarCompoundCalculatorPage() {
  const [nominalRate, setNominalRate] = useState("12"); // %
  const [principal, setPrincipal] = useState("100000");

  const rows = useMemo(() => {
    const r = Math.max(0, parseFloat(nominalRate) || 0) / 100;
    const p = Math.max(0, parseFloat(principal) || 0);

    const freqs = [
      { label: "Annual (m = 1)", m: 1 },
      { label: "Semi-Annual (m = 2)", m: 2 },
      { label: "Quarterly (m = 4)", m: 4 },
      { label: "Monthly (m = 12)", m: 12 },
      { label: "Daily (m = 365)", m: 365 },
    ];

    const list = freqs.map((f) => {
      const ear = Math.pow(1 + r / f.m, f.m) - 1;
      const amount = p * (1 + ear);
      return {
        label: f.label,
        earPct: (ear * 100).toFixed(3),
        amount: Math.round(amount).toLocaleString("en-IN"),
      };
    });

    const contEar = Math.exp(r) - 1;
    list.push({
      label: "Continuous (eʳ − 1)",
      earPct: (contEar * 100).toFixed(3),
      amount: Math.round(p * (1 + contEar)).toLocaleString("en-IN"),
    });

    return list;
  }, [nominalRate, principal]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Nominal vs Effective Annual Rate (EAR) Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compare <span className="font-mono">EAR = (1 + r/m)ᵐ − 1</span> across compounding frequencies.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Percent className="h-4 w-4 text-primary" />
            Rate &amp; Principal
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Nominal Annual Rate r (%)</label>
            <Input type="number" min={0} step="0.25" value={nominalRate} onChange={(e) => setNominalRate(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Principal (₹)</label>
            <Input type="number" min={0} step="1000" value={principal} onChange={(e) => setPrincipal(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((r) => (
          <div key={r.label} className="rounded-xl border border-border bg-muted/30 p-4">
            <div className="text-xs font-medium text-muted-foreground">{r.label}</div>
            <div className="mt-1 text-xl font-extrabold text-primary">{r.earPct}% EAR</div>
            <div className="text-xs text-muted-foreground">1-Year Value: ₹{r.amount}</div>
          </div>
        ))}
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="ear-compound-calculator"
        title="How Compounding Frequency Changes Effective Rate"
        steps={[
          "Enter the quoted Nominal Annual Rate (%) and Principal amount.",
          "Compare EAR and 1-year maturity values from Annual up to Continuous compounding.",
        ]}
        faqs={[
          {
            question: "Why is EAR higher than Nominal Rate?",
            answer: "Because interest earned in earlier periods also earns interest during the same year.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/cagr-roi-calculator", label: "CAGR & ROI Calculator" },
          { href: "/tools/npv-pv-calculator", label: "NPV & Present Value Calculator" },
        ]}
      />
    </div>
  );
}
