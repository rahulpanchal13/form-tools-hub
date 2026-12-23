"use client";

import { useMemo, useState } from "react";
import { Landmark } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function NpvPvCalculatorPage() {
  const [initialOutlay, setInitialOutlay] = useState("100000");
  const [discountRate, setDiscountRate] = useState("10");
  const [cashFlowsRaw, setCashFlowsRaw] = useState("30000, 40000, 45000, 50000");

  const result = useMemo(() => {
    const out = Math.max(0, parseFloat(initialOutlay) || 0);
    const r = Math.max(0, parseFloat(discountRate) || 0) / 100;
    const flows = cashFlowsRaw
      .split(/[\s,]+/)
      .map((s) => parseFloat(s))
      .filter((n) => !Number.isNaN(n));

    let pvInflows = 0;
    flows.forEach((cf, idx) => {
      pvInflows += cf / Math.pow(1 + r, idx + 1);
    });

    const npv = pvInflows - out;
    const pi = out > 0 ? pvInflows / out : 0;

    return {
      pvInflows: pvInflows.toFixed(0),
      npv: npv.toFixed(0),
      pi: pi.toFixed(3),
      decision: npv >= 0 ? "Accept Project (NPV ≥ 0)" : "Reject Project (NPV < 0)",
    };
  }, [initialOutlay, discountRate, cashFlowsRaw]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          NPV &amp; Present Value (PV) Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate Net Present Value (<span className="font-mono">NPV</span>), Total PV of Inflows, and Profitability Index for BBA, MBA, and Finance.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Landmark className="h-4 w-4 text-primary" />
            Project Cash Flows (₹)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Initial Investment (₹)</label>
              <Input type="number" min={0} value={initialOutlay} onChange={(e) => setInitialOutlay(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Discount Rate (%)</label>
              <Input type="number" step="0.1" min={0} value={discountRate} onChange={(e) => setDiscountRate(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Annual Cash Inflows (Year 1, 2, ...)</label>
              <Input value={cashFlowsRaw} onChange={(e) => setCashFlowsRaw(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Net Present Value (NPV)</div>
              <div
                className={`mt-1 text-2xl font-extrabold ${
                  parseFloat(result.npv) >= 0 ? "text-primary" : "text-destructive"
                }`}
              >
                ₹{result.npv}
              </div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">PV of Inflows</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">₹{result.pvInflows}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Profitability Index (PI)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.pi}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Capital Budgeting Rule</div>
              <div className="mt-1 text-sm font-bold text-foreground">{result.decision}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="npv-pv-calculator"
        title="How to Calculate NPV"
        steps={[
          "Enter Initial Investment Outlay (₹) and Cost of Capital / Discount Rate (%).",
          "Enter Year 1, Year 2, ... Cash Inflows separated by commas.",
          "Read NPV, PV of Inflows, and Profitability Index (PI).",
        ]}
        faqs={[
          { question: "When should a project be accepted under NPV?", answer: "Accept when NPV > 0 (or PI > 1.0)." },
        ]}
        relatedLinks={[
          { href: "/tools/cagr-roi-calculator", label: "CAGR, ROI & Rule of 72" },
          { href: "/tools/breakeven-calculator", label: "Break-Even Point Calc" },
        ]}
      />
    </div>
  );
}
