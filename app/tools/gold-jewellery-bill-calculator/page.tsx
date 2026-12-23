"use client";

import { useEffect, useMemo, useState } from "react";
import { Coins, RefreshCw } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type PurityKey = "24K" | "22K" | "18K";
type MakingMode = "percent" | "per_gram" | "flat";

const PURITY_FACTOR: Record<PurityKey, number> = {
  "24K": 1,
  "22K": 22 / 24,
  "18K": 18 / 24,
};

// Reference baseline per 10g 24K in INR (editable by user to match local jeweller)
const FALLBACK_24K_PER_10G = 78500;

export default function GoldJewelleryBillCalculatorPage() {
  const [purity, setPurity] = useState<PurityKey>("22K");
  const [rate24kPer10g, setRate24kPer10g] = useState(String(FALLBACK_24K_PER_10G));
  const [rateSource, setRateSource] = useState<"live" | "reference">("reference");
  const [lastUpdated, setLastUpdated] = useState("Reference rate (editable)");
  const [loadingRate, setLoadingRate] = useState(false);

  const [weightGrams, setWeightGrams] = useState("10");
  const [makingMode, setMakingMode] = useState<MakingMode>("percent");
  const [makingValue, setMakingValue] = useState("12");
  const [hallmarkOther, setHallmarkOther] = useState("53.10"); // ₹45 + 18% GST standard HUID or custom

  // Old Gold Exchange
  const [useExchange, setUseExchange] = useState(false);
  const [oldWeightGrams, setOldWeightGrams] = useState("5");
  const [oldPurityPct, setOldPurityPct] = useState("91.6"); // 22K = 91.6%
  const [oldDeductionPct, setOldDeductionPct] = useState("2");

  const fetchLiveGoldRate = async () => {
    setLoadingRate(true);
    try {
      let inrPerOz = 0;
      let updatedLabel = "";

      try {
        const [xauRes, fxRes] = await Promise.all([
          fetch("https://api.gold-api.com/price/XAU", { cache: "no-store" }),
          fetch("https://open.er-api.com/v6/latest/USD", { cache: "no-store" }),
        ]);
        if (xauRes.ok && fxRes.ok) {
          const xauData = await xauRes.json();
          const fxData = await fxRes.json();
          const usdPerOz = Number(xauData?.price);
          const inrPerUsd = Number(fxData?.rates?.INR);
          if (usdPerOz > 0 && inrPerUsd > 0) {
            inrPerOz = usdPerOz * inrPerUsd;
            const dt = xauData?.updatedAt ? new Date(xauData.updatedAt) : new Date();
            updatedLabel = `${dt.toLocaleDateString("en-IN")} • ${dt.toLocaleTimeString("en-IN", {
              hour: "2-digit",
              minute: "2-digit",
            })} IST (Live Spot + ~6% est. duty)`;
          }
        }
      } catch {
        // Fallback to secondary CDN feed below
      }

      if (inrPerOz <= 0) {
        const res = await fetch(
          "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/xau.json",
          { cache: "no-store" }
        );
        if (!res.ok) throw new Error("Rate fetch failed");
        const data = await res.json();
        const fallbackOz = Number(data?.xau?.inr);
        if (Number.isFinite(fallbackOz) && fallbackOz > 0) {
          inrPerOz = fallbackOz;
          const apiDate = typeof data?.date === "string" ? data.date : new Date().toISOString().slice(0, 10);
          const timeStr = new Date().toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
          });
          updatedLabel = `${apiDate} • ${timeStr} IST (Spot + ~6% est. duty)`;
        }
      }

      if (inrPerOz > 0) {
        // 1 troy oz = 31.1034768 g; Indian retail includes customs/import premium (~6%)
        const spotPer10g = (inrPerOz / 31.1034768) * 10;
        const estRetail24kPer10g = Math.round(spotPer10g * 1.06);
        setRate24kPer10g(String(estRetail24kPer10g));
        setRateSource("live");
        setLastUpdated(updatedLabel);
      } else {
        throw new Error("Invalid rate response");
      }
    } catch {
      setRateSource("reference");
      setLastUpdated("Reference rate (offline/fallback — edit to match city rate)");
    } finally {
      setLoadingRate(false);
    }
  };

  useEffect(() => {
    fetchLiveGoldRate();
  }, []);

  const calc = useMemo(() => {
    const r24Per10g = Math.max(0, parseFloat(rate24kPer10g) || 0);
    const factor = PURITY_FACTOR[purity];
    const ratePer10gSelected = r24Per10g * factor;
    const ratePerGramSelected = ratePer10gSelected / 10;

    const wt = Math.max(0, parseFloat(weightGrams) || 0);
    const goldValue = wt * ratePerGramSelected;

    const mkVal = Math.max(0, parseFloat(makingValue) || 0);
    let makingCharge = 0;
    if (makingMode === "percent") {
      makingCharge = (goldValue * mkVal) / 100;
    } else if (makingMode === "per_gram") {
      makingCharge = wt * mkVal;
    } else {
      makingCharge = mkVal;
    }

    const other = Math.max(0, parseFloat(hallmarkOther) || 0);
    const taxableSubtotal = goldValue + makingCharge;
    const gst3 = taxableSubtotal * 0.03; // 3% GST on gold + making in India
    const grossBill = taxableSubtotal + gst3 + other;

    let exchangeCredit = 0;
    if (useExchange) {
      const oldWt = Math.max(0, parseFloat(oldWeightGrams) || 0);
      const oldPur = Math.min(100, Math.max(0, parseFloat(oldPurityPct) || 0)) / 100;
      const ded = Math.min(100, Math.max(0, parseFloat(oldDeductionPct) || 0)) / 100;
      const r24PerGram = r24Per10g / 10;
      exchangeCredit = oldWt * oldPur * r24PerGram * (1 - ded);
    }

    const finalPayable = Math.max(0, grossBill - exchangeCredit);

    return {
      rate24kPer10g: Math.round(r24Per10g).toLocaleString("en-IN"),
      rate22kPer10g: Math.round(r24Per10g * PURITY_FACTOR["22K"]).toLocaleString("en-IN"),
      rate18kPer10g: Math.round(r24Per10g * PURITY_FACTOR["18K"]).toLocaleString("en-IN"),
      ratePerGramSelected: ratePerGramSelected.toFixed(2),
      goldValue: Math.round(goldValue).toLocaleString("en-IN"),
      makingCharge: Math.round(makingCharge).toLocaleString("en-IN"),
      gst3: Math.round(gst3).toLocaleString("en-IN"),
      other: Math.round(other).toLocaleString("en-IN"),
      grossBill: Math.round(grossBill).toLocaleString("en-IN"),
      exchangeCredit: Math.round(exchangeCredit).toLocaleString("en-IN"),
      finalPayable: Math.round(finalPayable).toLocaleString("en-IN"),
    };
  }, [
    purity,
    rate24kPer10g,
    weightGrams,
    makingMode,
    makingValue,
    hallmarkOther,
    useExchange,
    oldWeightGrams,
    oldPurityPct,
    oldDeductionPct,
  ]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Gold Jewellery Bill Calculator (22K / 24K + Making + GST)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Estimate your total gold jewellery invoice—including gold value, making charges, 3% GST, and old gold exchange—before visiting the showroom.
        </p>
      </div>

      {/* Today's Rate Banner */}
      <Card className="border-amber-500/30 bg-amber-500/5">
        <CardContent className="flex flex-wrap items-center justify-between gap-4 pt-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-400">
              <Coins className="h-4 w-4" />
              Today&apos;s Indicative Gold Rate (per 10g)
            </div>
            <div className="flex flex-wrap gap-4 text-sm font-bold text-foreground">
              <span>24K: ₹{calc.rate24kPer10g}</span>
              <span>22K: ₹{calc.rate22kPer10g}</span>
              <span>18K: ₹{calc.rate18kPer10g}</span>
            </div>
            <div className="text-xs text-muted-foreground">
              Last Updated: {lastUpdated} • {rateSource === "live" ? "Live Bullion Feed" : "Fallback"}
            </div>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={fetchLiveGoldRate}
            disabled={loadingRate}
            className="gap-1.5"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loadingRate ? "animate-spin" : ""}`} />
            {loadingRate ? "Refreshing..." : "Refresh Rate"}
          </Button>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Inputs */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">1. Jewellery &amp; Making Charge Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              {(["22K", "24K", "18K"] as PurityKey[]).map((p) => (
                <Button
                  key={p}
                  size="sm"
                  variant={purity === p ? "default" : "outline"}
                  onClick={() => setPurity(p)}
                >
                  {p} ({p === "24K" ? "99.9%" : p === "22K" ? "91.6%" : "75%"})
                </Button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">24K Rate (₹ / 10g)</label>
                <Input
                  type="number"
                  min={0}
                  step="100"
                  value={rate24kPer10g}
                  onChange={(e) => setRate24kPer10g(e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Jewellery Weight (grams)</label>
                <Input
                  type="number"
                  min={0}
                  step="0.1"
                  value={weightGrams}
                  onChange={(e) => setWeightGrams(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs text-muted-foreground">Making Charge Type</label>
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  variant={makingMode === "percent" ? "default" : "outline"}
                  onClick={() => setMakingMode("percent")}
                >
                  % of Gold Value
                </Button>
                <Button
                  size="sm"
                  variant={makingMode === "per_gram" ? "default" : "outline"}
                  onClick={() => setMakingMode("per_gram")}
                >
                  ₹ per Gram
                </Button>
                <Button
                  size="sm"
                  variant={makingMode === "flat" ? "default" : "outline"}
                  onClick={() => setMakingMode("flat")}
                >
                  Flat ₹
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">
                  Making Charge ({makingMode === "percent" ? "%" : makingMode === "per_gram" ? "₹/g" : "₹"})
                </label>
                <Input
                  type="number"
                  min={0}
                  step="0.5"
                  value={makingValue}
                  onChange={(e) => setMakingValue(e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Hallmark / Other (₹)</label>
                <Input
                  type="number"
                  min={0}
                  step="10"
                  value={hallmarkOther}
                  onChange={(e) => setHallmarkOther(e.target.value)}
                />
              </div>
            </div>

            {/* Old Gold Exchange */}
            <div className="border-t border-border pt-3">
              <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-foreground">
                <input
                  type="checkbox"
                  checked={useExchange}
                  onChange={(e) => setUseExchange(e.target.checked)}
                  className="h-4 w-4 accent-primary"
                />
                Include Old Gold Exchange Estimate
              </label>

              {useExchange && (
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div className="space-y-1">
                    <label className="text-[11px] text-muted-foreground">Old Wt (g)</label>
                    <Input
                      type="number"
                      min={0}
                      step="0.1"
                      value={oldWeightGrams}
                      onChange={(e) => setOldWeightGrams(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] text-muted-foreground">Purity (%)</label>
                    <Input
                      type="number"
                      min={0}
                      max={100}
                      step="0.1"
                      value={oldPurityPct}
                      onChange={(e) => setOldPurityPct(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] text-muted-foreground">Deduction (%)</label>
                    <Input
                      type="number"
                      min={0}
                      max={50}
                      step="0.5"
                      value={oldDeductionPct}
                      onChange={(e) => setOldDeductionPct(e.target.value)}
                    />
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Estimated Bill Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">2. Estimated Bill Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">
                Estimated Final Payable ({purity} • {weightGrams || 0}g)
              </div>
              <div className="mt-1 text-3xl font-extrabold text-primary">
                ₹{calc.finalPayable}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                {purity} Rate used: ₹{calc.ratePerGramSelected}/g
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between rounded-lg bg-muted/30 px-3 py-2">
                <span className="text-muted-foreground">Gold Value ({purity})</span>
                <span className="font-semibold">₹{calc.goldValue}</span>
              </div>
              <div className="flex justify-between rounded-lg bg-muted/30 px-3 py-2">
                <span className="text-muted-foreground">Making Charges</span>
                <span className="font-semibold">₹{calc.makingCharge}</span>
              </div>
              <div className="flex justify-between rounded-lg bg-muted/30 px-3 py-2">
                <span className="text-muted-foreground">GST (3% on Gold + Making)</span>
                <span className="font-semibold">₹{calc.gst3}</span>
              </div>
              <div className="flex justify-between rounded-lg bg-muted/30 px-3 py-2">
                <span className="text-muted-foreground">Hallmark / Other Charges</span>
                <span className="font-semibold">₹{calc.other}</span>
              </div>
              {useExchange && (
                <>
                  <div className="flex justify-between rounded-lg bg-muted/30 px-3 py-2">
                    <span className="text-muted-foreground">Gross Bill Total</span>
                    <span className="font-semibold">₹{calc.grossBill}</span>
                  </div>
                  <div className="flex justify-between rounded-lg bg-emerald-500/10 px-3 py-2 text-emerald-700 dark:text-emerald-300">
                    <span>Less: Old Gold Exchange Credit</span>
                    <span className="font-bold">− ₹{calc.exchangeCredit}</span>
                  </div>
                </>
              )}
            </div>

            <p className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-3 text-xs text-muted-foreground">
              <strong>Disclaimer:</strong> This is an indicative estimate only. Your jeweller&apos;s final invoice may differ based on local city bullion association rates, stone/diamond weights, wastage norms, or showroom-specific discounts.
            </p>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="gold-jewellery-bill-calculator"
        title="How Gold Jewellery Bills Are Calculated in India"
        steps={[
          "Check today's indicative 24K/22K rate (or enter your local jeweller's exact per-10g rate).",
          "Select purity (22K, 24K, or 18K), enter weight in grams, and add making charges (% or ₹/g).",
          "3% GST is applied on (Gold Value + Making Charges); optionally subtract old gold exchange value.",
        ]}
        faqs={[
          {
            question: "How much GST is charged on gold jewellery in India?",
            answer: "Gold jewellery attracts 3% GST on the combined value of gold and making charges.",
          },
          {
            question: "Why does the showroom rate differ slightly from international spot prices?",
            answer: "Local Indian retail rates include import duties, local bullion premiums, and city-level association adjustments.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/gst-calculator", label: "GST Calculator" },
          { href: "/tools/markup-margin-discount-calc", label: "Markup vs Margin & Discount" },
        ]}
      />
    </div>
  );
}
