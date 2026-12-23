"use client";

import { useMemo, useState } from "react";
import { TrendingUp } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function StepUpSipCalculatorPage() {
  const [monthlySip, setMonthlySip] = useState("5000");
  const [stepUpPct, setStepUpPct] = useState("10");
  const [cagrPct, setCagrPct] = useState("12");
  const [years, setYears] = useState("15");

  const res = useMemo(() => {
    let sip = Math.max(0, parseFloat(monthlySip) || 0);
    const step = Math.max(0, parseFloat(stepUpPct) || 0) / 100;
    const annualR = Math.max(0, parseFloat(cagrPct) || 0) / 100;
    const monthlyR = annualR / 12;
    const yrs = Math.min(40, Math.max(1, parseInt(years, 10) || 1));

    let corpus = 0;
    let invested = 0;

    for (let y = 1; y <= yrs; y++) {
      for (let m = 1; m <= 12; m++) {
        invested += sip;
        corpus = (corpus + sip) * (1 + monthlyR);
      }
      sip = sip * (1 + step);
    }

    const gains = Math.max(0, corpus - invested);
    return {
      invested: Math.round(invested).toLocaleString("en-IN"),
      gains: Math.round(gains).toLocaleString("en-IN"),
      corpus: Math.round(corpus).toLocaleString("en-IN"),
    };
  }, [monthlySip, stepUpPct, cagrPct, years]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Step-Up SIP Wealth Projector
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          See how increasing your monthly SIP by a fixed % every year accelerates long-term compounding.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <TrendingUp className="h-4 w-4 text-primary" />
            SIP &amp; Step-Up Parameters
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-4">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Starting SIP (₹/mo)</label>
            <Input type="number" min={0} step="500" value={monthlySip} onChange={(e) => setMonthlySip(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Annual Step-Up (%)</label>
            <Input type="number" min={0} value={stepUpPct} onChange={(e) => setStepUpPct(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Expected Return (% p.a.)</label>
            <Input type="number" min={0} step="0.5" value={cagrPct} onChange={(e) => setCagrPct(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Duration (Years)</label>
            <Input type="number" min={1} max={40} value={years} onChange={(e) => setYears(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-primary/10 p-4">
          <div className="text-xs text-muted-foreground">Projected Final Corpus</div>
          <div className="text-2xl font-extrabold text-primary">₹{res.corpus}</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Total Invested</div>
          <div className="text-2xl font-extrabold text-foreground">₹{res.invested}</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Estimated Wealth Gain</div>
          <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">₹{res.gains}</div>
        </div>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="step-up-sip-calculator"
        title="Why Annual Step-Up SIP Builds Larger Wealth"
        steps={[
          "Enter starting monthly SIP, annual step-up %, expected annual return %, and years.",
          "Stepping up SIP alongside salary increments boosts final corpus dramatically.",
        ]}
        faqs={[
          {
            question: "What if Step-Up % is 0?",
            answer: "It behaves as a standard fixed monthly SIP.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/sip-calculator", label: "Standard SIP & Lumpsum Calculator" },
          { href: "/tools/ear-compound-calculator", label: "Nominal vs Effective Rate (EAR)" },
        ]}
      />
    </div>
  );
}
