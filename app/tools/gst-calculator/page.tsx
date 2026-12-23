"use client";

import { useMemo, useState } from "react";
import { Receipt } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function GstCalculatorPage() {
  const [amount, setAmount] = useState("10000");
  const [rate, setRate] = useState("18");
  const [mode, setMode] = useState<"exclusive" | "inclusive">("exclusive");

  const result = useMemo(() => {
    const amt = Math.max(0, parseFloat(amount) || 0);
    const r = Math.max(0, parseFloat(rate) || 0);

    let net = amt;
    let gst = 0;
    let gross = amt;

    if (mode === "exclusive") {
      gst = (amt * r) / 100;
      gross = amt + gst;
    } else {
      net = amt / (1 + r / 100);
      gst = amt - net;
      gross = amt;
    }

    return {
      net: net.toFixed(2),
      gst: gst.toFixed(2),
      cgst: (gst / 2).toFixed(2),
      gross: gross.toFixed(2),
    };
  }, [amount, rate, mode]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          GST (5% / 12% / 18% / 28%) Tax Splitter
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate Exclusive or Inclusive GST along with exact CGST + SGST (50/50) and IGST amounts.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="button" variant={mode === "exclusive" ? "default" : "outline"} onClick={() => setMode("exclusive")}>
          Add GST (Exclusive)
        </Button>
        <Button type="button" variant={mode === "inclusive" ? "default" : "outline"} onClick={() => setMode("inclusive")}>
          Remove GST (Inclusive)
        </Button>
        {["5", "12", "18", "28"].map((r) => (
          <Button key={r} type="button" size="sm" variant={rate === r ? "default" : "outline"} onClick={() => setRate(r)}>
            {r}%
          </Button>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Receipt className="h-4 w-4 text-primary" />
            Amount &amp; Tax Rate
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Amount (₹)</label>
              <Input type="number" min={0} value={amount} onChange={(e) => setAmount(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">GST Rate (%)</label>
              <Input type="number" step="any" min={0} value={rate} onChange={(e) => setRate(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Base / Net Amount</div>
              <div className="mt-1 text-xl font-extrabold text-foreground">₹{result.net}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Total GST / IGST</div>
              <div className="mt-1 text-xl font-extrabold text-primary">₹{result.gst}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">CGST + SGST (each)</div>
              <div className="mt-1 text-xl font-extrabold text-foreground">₹{result.cgst}</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Final Gross Total</div>
              <div className="mt-1 text-xl font-extrabold text-primary">₹{result.gross}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="gst-calculator"
        title="How to Calculate GST, CGST & SGST"
        steps={[
          "Choose Add GST (Exclusive) or Remove GST (Inclusive).",
          "Click a standard slab (5%, 12%, 18%, 28%) or enter a custom rate.",
          "View Net Amount, Total GST (IGST), and 50/50 CGST + SGST split.",
        ]}
        faqs={[
          {
            question: "How is Inclusive GST extracted from a gross bill?",
            answer: "Base Amount = Gross Amount / (1 + GST% / 100).",
          },
          {
            question: "When does CGST + SGST apply vs IGST?",
            answer: "Intra-state sales split GST equally into CGST + SGST; inter-state sales charge IGST.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/breakeven-calculator", label: "Break-Even Point Calc" },
          { href: "/tools/depreciation-calculator", label: "Depreciation (SLM & WDV)" },
          { href: "/tools/percentage-change", label: "Percentage Change Calc" },
        ]}
      />
    </div>
  );
}
