"use client";

import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function FinancialRatiosCalculatorPage() {
  const [currAssets, setCurrAssets] = useState("250000");
  const [inventory, setInventory] = useState("50000");
  const [currLiab, setCurrLiab] = useState("100000");
  const [totalDebt, setTotalDebt] = useState("150000");
  const [equity, setEquity] = useState("300000");
  const [netIncome, setNetIncome] = useState("60000");

  const result = useMemo(() => {
    const ca = Math.max(0, parseFloat(currAssets) || 0);
    const inv = Math.max(0, parseFloat(inventory) || 0);
    const cl = Math.max(1, parseFloat(currLiab) || 1);
    const debt = Math.max(0, parseFloat(totalDebt) || 0);
    const eq = Math.max(1, parseFloat(equity) || 1);
    const ni = parseFloat(netIncome) || 0;

    return {
      currentRatio: (ca / cl).toFixed(2),
      quickRatio: ((ca - inv) / cl).toFixed(2),
      debtToEquity: (debt / eq).toFixed(2),
      roePct: ((ni / eq) * 100).toFixed(1),
    };
  }, [currAssets, inventory, currLiab, totalDebt, equity, netIncome]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Accounting Ratios (Current, Quick &amp; ROE) Calc
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Current Ratio, Quick Ratio, Debt-to-Equity, and Return on Equity (ROE %) for Financial Statement Analysis.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Calculator className="h-4 w-4 text-primary" />
            Balance Sheet &amp; Income Inputs (₹)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Current Assets (₹)</label>
              <Input type="number" min={0} value={currAssets} onChange={(e) => setCurrAssets(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Inventory / Stock (₹)</label>
              <Input type="number" min={0} value={inventory} onChange={(e) => setInventory(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Current Liabilities (₹)</label>
              <Input type="number" min={1} value={currLiab} onChange={(e) => setCurrLiab(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Total Debt (₹)</label>
              <Input type="number" min={0} value={totalDebt} onChange={(e) => setTotalDebt(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Shareholders&apos; Equity (₹)</label>
              <Input type="number" min={1} value={equity} onChange={(e) => setEquity(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Net Profit / Income (₹)</label>
              <Input type="number" step="any" value={netIncome} onChange={(e) => setNetIncome(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Current Ratio (CA / CL)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.currentRatio} : 1</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Quick Ratio</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.quickRatio} : 1</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Debt-to-Equity</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.debtToEquity}</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Return on Equity (ROE)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.roePct}%</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="financial-ratios-calculator"
        title="How to Interpret Financial Ratios"
        steps={[
          "Enter Current Assets, Inventory, Current Liabilities, Debt, Equity, and Net Income.",
          "Read Liquidity (Current & Quick), Leverage (Debt-to-Equity), and Profitability (ROE) ratios.",
        ]}
        faqs={[
          { question: "What is an ideal Current Ratio?", answer: "Typically 2:1 is considered healthy in standard textbook problems." },
        ]}
        relatedLinks={[
          { href: "/tools/breakeven-calculator", label: "Break-Even Point Calc" },
          { href: "/tools/npv-pv-calculator", label: "NPV & Present Value" },
        ]}
      />
    </div>
  );
}
