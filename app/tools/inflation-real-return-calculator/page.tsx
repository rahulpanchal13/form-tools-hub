"use client";

import { useMemo, useState } from "react";
import { TrendingDown } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function InflationRealReturnCalculatorPage() {
  const [amount, setAmount] = useState("100000");
  const [nominalPct, setNominalPct] = useState("9");
  const [inflationPct, setInflationPct] = useState("6");
  const [years, setYears] = useState("10");

  const res = useMemo(() => {
    const p = Math.max(0, parseFloat(amount) || 0);
    const r = (parseFloat(nominalPct) || 0) / 100;
    const inf = (parseFloat(inflationPct) || 0) / 100;
    const n = Math.max(1, parseFloat(years) || 1);

    const realRate = (1 + r) / (1 + inf) - 1;
    const nominalFv = p * Math.pow(1 + r, n);
    const realFv = p * Math.pow(1 + realRate, n);
    const purchasingPowerIfIdle = p / Math.pow(1 + inf, n);

    return {
      realRatePct: (realRate * 100).toFixed(2),
      nominalFv: Math.round(nominalFv).toLocaleString("en-IN"),
      realFv: Math.round(realFv).toLocaleString("en-IN"),
      idlePower: Math.round(purchasingPowerIfIdle).toLocaleString("en-IN"),
    };
  }, [amount, nominalPct, inflationPct, years]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Real Return (Fisher Eq) &amp; Inflation Erosion Calc
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Find inflation-adjusted Real Return using <span className="font-mono">(1 + r)/(1 + i) − 1</span> and future purchasing power.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <TrendingDown className="h-4 w-4 text-primary" />
            Return &amp; Inflation Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-4">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Principal (₹)</label>
            <Input type="number" min={0} value={amount} onChange={(e) => setAmount(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Nominal Return (%)</label>
            <Input type="number" step="0.5" value={nominalPct} onChange={(e) => setNominalPct(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Inflation Rate (%)</label>
            <Input type="number" step="0.5" value={inflationPct} onChange={(e) => setInflationPct(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Years</label>
            <Input type="number" min={1} value={years} onChange={(e) => setYears(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-primary/10 p-4">
          <div className="text-xs text-muted-foreground">Real Rate of Return</div>
          <div className="text-2xl font-extrabold text-primary">{res.realRatePct}% p.a.</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Today&apos;s Value of Corpus</div>
          <div className="text-2xl font-extrabold text-foreground">₹{res.realFv}</div>
          <div className="text-xs text-muted-foreground">Nominal: ₹{res.nominalFv}</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Idle Cash Purchasing Power</div>
          <div className="text-2xl font-extrabold text-rose-600 dark:text-rose-400">₹{res.idlePower}</div>
        </div>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="inflation-real-return-calculator"
        title="How Fisher's Equation Measures Real Wealth"
        steps={[
          "Enter nominal investment return %, expected annual inflation %, and time horizon.",
          "Real Rate = (1 + r)/(1 + i) − 1; idle cash loses purchasing power exponentially.",
        ]}
        faqs={[
          {
            question: "What happens if Inflation > Nominal Return?",
            answer: "Your Real Rate of Return is negative, meaning purchasing power shrinks over time.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/step-up-sip-calculator", label: "Step-Up SIP Wealth Projector" },
          { href: "/tools/ear-compound-calculator", label: "Nominal vs Effective Rate (EAR)" },
        ]}
      />
    </div>
  );
}
