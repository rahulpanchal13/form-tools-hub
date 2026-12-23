"use client";

import { useMemo, useState } from "react";
import { Wallet } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function PaybackArrCalculatorPage() {
  const [investment, setInvestment] = useState("500000");
  const [inflowsText, setInflowsText] = useState("150000, 180000, 200000, 170000, 120000");

  const res = useMemo(() => {
    const inv = Math.max(1, parseFloat(investment) || 1);
    const inflows = inflowsText
      .split(/[\s,]+/)
      .map(Number)
      .filter((v) => !Number.isNaN(v));

    let cum = 0;
    let payback = "Not Recovered";
    for (let i = 0; i < inflows.length; i++) {
      const prev = cum;
      cum += inflows[i];
      if (cum >= inv) {
        const rem = inv - prev;
        const frac = inflows[i] > 0 ? rem / inflows[i] : 0;
        payback = `${(i + frac).toFixed(2)} yrs`;
        break;
      }
    }

    const totalInflow = inflows.reduce((a, b) => a + b, 0);
    const years = Math.max(1, inflows.length);
    const avgAnnualProfit = (totalInflow - inv) / years;
    const arrPct = (avgAnnualProfit / inv) * 100;

    return {
      payback,
      totalInflow: Math.round(totalInflow).toLocaleString("en-IN"),
      arrPct: arrPct.toFixed(2),
    };
  }, [investment, inflowsText]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Payback Period &amp; ARR Capital Budgeting Calc
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute fractional Payback Period and Accounting Rate of Return (ARR %) from annual cash inflows.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Wallet className="h-4 w-4 text-primary" />
            Project Cash Flows (₹)
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Initial Investment (₹)</label>
            <Input type="number" min={1} value={investment} onChange={(e) => setInvestment(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Annual Cash Inflows (comma separated)</label>
            <Input value={inflowsText} onChange={(e) => setInflowsText(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-primary/10 p-4">
          <div className="text-xs text-muted-foreground">Payback Period</div>
          <div className="text-2xl font-extrabold text-primary">{res.payback}</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">ARR (on Initial Inv.)</div>
          <div className="text-2xl font-extrabold text-foreground">{res.arrPct}%</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Total Cash Inflow</div>
          <div className="text-2xl font-extrabold text-foreground">₹{res.totalInflow}</div>
        </div>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="payback-arr-calculator"
        title="How Payback Period & ARR Evaluate Projects"
        steps={[
          "Enter initial project outlay and comma-separated annual cash inflows.",
          "Payback Period tells how many years it takes to recover initial cost.",
        ]}
        faqs={[
          {
            question: "What is a limitation of simple Payback Period?",
            answer: "It ignores the time value of money and cash flows occurring after the payback date.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/npv-pv-calculator", label: "NPV & Present Value Calculator" },
          { href: "/tools/working-capital-calculator", label: "Working Capital & CCC Calc" },
        ]}
      />
    </div>
  );
}
