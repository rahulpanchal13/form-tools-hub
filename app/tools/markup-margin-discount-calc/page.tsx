"use client";

import { useMemo, useState } from "react";
import { Tag } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function MarkupMarginDiscountCalcPage() {
  const [listPrice, setListPrice] = useState("2000");
  const [disc1, setDisc1] = useState("10");
  const [disc2, setDisc2] = useState("5");

  const [costPrice, setCostPrice] = useState("800");
  const [sellPrice, setSellPrice] = useState("1000");

  const discRes = useMemo(() => {
    const lp = Math.max(0, parseFloat(listPrice) || 0);
    const d1 = Math.min(100, Math.max(0, parseFloat(disc1) || 0)) / 100;
    const d2 = Math.min(100, Math.max(0, parseFloat(disc2) || 0)) / 100;

    const net = lp * (1 - d1) * (1 - d2);
    const singleEq = (1 - (1 - d1) * (1 - d2)) * 100;
    return {
      net: net.toFixed(2),
      singleEq: singleEq.toFixed(2),
    };
  }, [listPrice, disc1, disc2]);

  const marginRes = useMemo(() => {
    const cp = Math.max(0.01, parseFloat(costPrice) || 1);
    const sp = Math.max(0.01, parseFloat(sellPrice) || 1);
    const profit = sp - cp;
    const markup = (profit / cp) * 100;
    const margin = (profit / sp) * 100;
    return {
      profit: profit.toFixed(2),
      markup: markup.toFixed(2),
      margin: margin.toFixed(2),
    };
  }, [costPrice, sellPrice]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Markup vs Margin &amp; Successive Discount Calc
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute equivalent single discount from chained discounts and compare Cost Markup % vs Selling Margin %.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Tag className="h-4 w-4 text-primary" />
              1. Successive Trade Discounts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">List Price (₹)</label>
                <Input type="number" min={0} value={listPrice} onChange={(e) => setListPrice(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Disc 1 (%)</label>
                <Input type="number" min={0} max={100} value={disc1} onChange={(e) => setDisc1(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Disc 2 (%)</label>
                <Input type="number" min={0} max={100} value={disc2} onChange={(e) => setDisc2(e.target.value)} />
              </div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Net Invoice Price</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">₹{discRes.net}</div>
              <div className="text-xs text-muted-foreground">Single Equivalent Discount: {discRes.singleEq}%</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">2. Cost Markup vs Gross Margin</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Cost Price (₹)</label>
                <Input type="number" min={0.01} value={costPrice} onChange={(e) => setCostPrice(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Selling Price (₹)</label>
                <Input type="number" min={0.01} value={sellPrice} onChange={(e) => setSellPrice(e.target.value)} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Markup % (on Cost)</div>
                <div className="text-xl font-extrabold text-primary">{marginRes.markup}%</div>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Margin % (on Sales)</div>
                <div className="text-xl font-extrabold text-foreground">{marginRes.margin}%</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="markup-margin-discount-calc"
        title="Difference Between Markup and Margin"
        steps={[
          "Markup = Profit / Cost Price × 100, while Gross Margin = Profit / Selling Price × 100.",
          "Successive discounts d₁ and d₂ equal a single discount of d₁ + d₂ − (d₁d₂)/100.",
        ]}
        faqs={[
          {
            question: "Why is 10% + 10% discount not 20%?",
            answer: "The second 10% applies to the already-reduced 90% price, giving 19% total discount.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/cost-sheet-builder", label: "Cost Sheet & COGS Builder" },
          { href: "/tools/gst-calculator", label: "GST Calculator" },
        ]}
      />
    </div>
  );
}
