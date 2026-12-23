"use client";

import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function SiCiRule72CalculatorPage() {
  const [principal, setPrincipal] = useState("50000");
  const [ratePct, setRatePct] = useState("10");
  const [years, setYears] = useState("5");

  const res = useMemo(() => {
    const p = Math.max(0, parseFloat(principal) || 0);
    const r = Math.max(0.01, parseFloat(ratePct) || 0.01);
    const t = Math.max(0, parseFloat(years) || 0);

    const si = (p * r * t) / 100;
    const ci = p * Math.pow(1 + r / 100, t) - p;
    const diff = ci - si;
    const rule72 = 72 / r;
    const exactDouble = Math.log(2) / Math.log(1 + r / 100);

    return {
      si: Math.round(si).toLocaleString("en-IN"),
      ci: Math.round(ci).toLocaleString("en-IN"),
      diff: Math.round(diff).toLocaleString("en-IN"),
      rule72: rule72.toFixed(2),
      exactDouble: exactDouble.toFixed(2),
    };
  }, [principal, ratePct, years]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          SI vs CI &amp; Rule of 72 Doubling Time Calc
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compare Simple Interest vs Compound Interest gains and check Rule of 72 doubling years.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Calculator className="h-4 w-4 text-primary" />
            Principal, Rate &amp; Time
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Principal (₹)</label>
            <Input type="number" min={0} value={principal} onChange={(e) => setPrincipal(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Annual Rate (%)</label>
            <Input type="number" min={0.1} step="0.5" value={ratePct} onChange={(e) => setRatePct(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Time (Years)</label>
            <Input type="number" min={0} step="0.5" value={years} onChange={(e) => setYears(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-border bg-primary/10 p-4">
          <div className="text-xs text-muted-foreground">Compound Interest</div>
          <div className="text-2xl font-extrabold text-primary">₹{res.ci}</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Simple Interest</div>
          <div className="text-2xl font-extrabold text-foreground">₹{res.si}</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">CI − SI Extra Gain</div>
          <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">₹{res.diff}</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Doubling Time (Rule 72)</div>
          <div className="text-xl font-extrabold text-foreground">{res.rule72} yrs</div>
          <div className="text-[11px] text-muted-foreground">Exact: {res.exactDouble} yrs</div>
        </div>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="si-ci-rule72-calculator"
        title="How Rule of 72 Estimates Doubling Time"
        steps={[
          "Enter Principal, Annual Interest Rate %, and Time in years.",
          "Rule of 72 approximates compound doubling time as 72 / Rate%.",
        ]}
        faqs={[
          {
            question: "When are SI and CI equal?",
            answer: "For 1 year with annual compounding, SI and CI yield the exact same interest.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/aptitude-calculator", label: "Quantitative Aptitude Calculator" },
          { href: "/tools/ear-compound-calculator", label: "Nominal vs Effective Rate (EAR)" },
        ]}
      />
    </div>
  );
}
