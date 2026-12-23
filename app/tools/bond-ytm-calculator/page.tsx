"use client";

import { useMemo, useState } from "react";
import { Landmark } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function BondYtmCalculatorPage() {
  const [faceValue, setFaceValue] = useState("1000");
  const [couponRate, setCouponRate] = useState("8"); // %
  const [marketPrice, setMarketPrice] = useState("940");
  const [years, setYears] = useState("5");

  const result = useMemo(() => {
    const f = Math.max(1, parseFloat(faceValue) || 1000);
    const cRate = Math.max(0, parseFloat(couponRate) || 0) / 100;
    const p = Math.max(1, parseFloat(marketPrice) || 1);
    const n = Math.max(1, parseFloat(years) || 1);

    const annualCoupon = f * cRate;
    const currentYield = (annualCoupon / p) * 100;
    // Approx YTM = [C + (F - P)/n] / [(F + P)/2]
    const approxYtm = ((annualCoupon + (f - p) / n) / ((f + p) / 2)) * 100;

    return {
      annualCoupon: annualCoupon.toFixed(2),
      currentYield: currentYield.toFixed(2),
      approxYtm: approxYtm.toFixed(2),
      status: p < f ? "Trading at Discount" : p > f ? "Trading at Premium" : "Trading at Par",
    };
  }, [faceValue, couponRate, marketPrice, years]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Bond Yield (Current Yield &amp; Approx YTM) Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Annual Coupon, Current Yield, and Approximate Yield to Maturity (YTM) for fixed-income analysis.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Landmark className="h-4 w-4 text-primary" />
              Bond Details
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Face Value (₹)</label>
              <Input type="number" min={1} value={faceValue} onChange={(e) => setFaceValue(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Coupon Rate (%)</label>
              <Input type="number" min={0} step="0.25" value={couponRate} onChange={(e) => setCouponRate(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Market Price (₹)</label>
              <Input type="number" min={1} value={marketPrice} onChange={(e) => setMarketPrice(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Years to Maturity</label>
              <Input type="number" min={1} value={years} onChange={(e) => setYears(e.target.value)} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Yield Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Approximate YTM</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.approxYtm}%</div>
              <div className="text-xs text-muted-foreground">{result.status}</div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Annual Coupon</div>
                <div className="font-bold text-foreground">₹{result.annualCoupon}</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Current Yield</div>
                <div className="font-bold text-foreground">{result.currentYield}%</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="bond-ytm-calculator"
        title="How Approximate Bond YTM Works"
        steps={[
          "Enter Face Value, Coupon Rate (%), current Market Price, and Years to Maturity.",
          "Inspect Annual Coupon, Current Yield (Coupon / Price), and Approximate YTM.",
        ]}
        faqs={[
          {
            question: "When is YTM higher than the Coupon Rate?",
            answer: "When a bond trades below Face Value (at a discount), capital gain at maturity pushes YTM above the coupon rate.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/npv-pv-calculator", label: "NPV & Present Value Calculator" },
          { href: "/tools/ear-compound-calculator", label: "Nominal vs Effective Rate (EAR)" },
        ]}
      />
    </div>
  );
}
