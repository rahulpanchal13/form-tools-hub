"use client";

import { useMemo, useState } from "react";
import { Gauge } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Mode = "profit" | "interest" | "speed";

export default function AptitudeCalculatorPage() {
  const [mode, setMode] = useState<Mode>("profit");

  // Profit / Loss
  const [costPrice, setCostPrice] = useState("800");
  const [sellingPrice, setSellingPrice] = useState("960");

  // Simple & Compound Interest
  const [principal, setPrincipal] = useState("10000");
  const [rate, setRate] = useState("8");
  const [timeYears, setTimeYears] = useState("2");

  // Speed, Distance, Time
  const [distanceKm, setDistanceKm] = useState("180");
  const [hours, setHours] = useState("3");

  const profitStats = useMemo(() => {
    const cp = Math.max(0.01, Number(costPrice) || 0.01);
    const sp = Math.max(0, Number(sellingPrice) || 0);
    const diff = sp - cp;
    const pct = (Math.abs(diff) / cp) * 100;
    return {
      isProfit: diff >= 0,
      amount: Math.abs(diff),
      pct,
    };
  }, [costPrice, sellingPrice]);

  const interestStats = useMemo(() => {
    const p = Math.max(0, Number(principal) || 0);
    const r = Math.max(0, Number(rate) || 0);
    const t = Math.max(0, Number(timeYears) || 0);
    const si = (p * r * t) / 100;
    const ciAmount = p * Math.pow(1 + r / 100, t);
    const ci = ciAmount - p;
    return {
      si,
      siTotal: p + si,
      ci,
      ciTotal: ciAmount,
      diff: ci - si,
    };
  }, [principal, rate, timeYears]);

  const speedStats = useMemo(() => {
    const d = Math.max(0, Number(distanceKm) || 0);
    const h = Math.max(0.01, Number(hours) || 0.01);
    const kmh = d / h;
    const ms = (kmh * 5) / 18;
    return { kmh, ms };
  }, [distanceKm, hours]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Aptitude Helper (Profit/Loss, SI/CI &amp; Speed-Time)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Verify Profit &amp; Loss %, Simple vs Compound Interest, and
          Speed-Distance-Time answers while practicing for SSC, Bank, and placement
          tests.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "profit", label: "Profit & Loss %" },
            { id: "interest", label: "Simple vs Compound Interest" },
            { id: "speed", label: "Speed / Distance / Time" },
          ] as const
        ).map((m) => (
          <Button
            key={m.id}
            type="button"
            size="sm"
            variant={mode === m.id ? "default" : "outline"}
            onClick={() => setMode(m.id)}
          >
            {m.label}
          </Button>
        ))}
      </div>

      {mode === "profit" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Gauge className="h-4 w-4 text-primary" />
              Profit &amp; Loss Calculator
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="apt-cp">Cost Price (CP ₹)</Label>
                <Input
                  id="apt-cp"
                  type="number"
                  min={0}
                  value={costPrice}
                  onChange={(e) => setCostPrice(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="apt-sp">Selling Price (SP ₹)</Label>
                <Input
                  id="apt-sp"
                  type="number"
                  min={0}
                  value={sellingPrice}
                  onChange={(e) => setSellingPrice(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-xl border border-border bg-muted/40 p-4 text-center">
              <div>
                <div className="text-xs text-muted-foreground">
                  {profitStats.isProfit ? "Net Profit" : "Net Loss"}
                </div>
                <div className="mt-1 text-2xl font-extrabold text-foreground">
                  ₹{profitStats.amount.toFixed(2)}
                </div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">
                  {profitStats.isProfit ? "Profit %" : "Loss %"}
                </div>
                <div className="mt-1 text-2xl font-extrabold text-primary">
                  {profitStats.pct.toFixed(2)}%
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {mode === "interest" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Gauge className="h-4 w-4 text-primary" />
              Simple vs Compound Interest
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="space-y-1.5">
                <Label htmlFor="apt-p">Principal (₹)</Label>
                <Input
                  id="apt-p"
                  type="number"
                  min={0}
                  value={principal}
                  onChange={(e) => setPrincipal(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="apt-r">Rate (% p.a.)</Label>
                <Input
                  id="apt-r"
                  type="number"
                  step="0.1"
                  min={0}
                  value={rate}
                  onChange={(e) => setRate(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="apt-t">Time (Years)</Label>
                <Input
                  id="apt-t"
                  type="number"
                  step="0.5"
                  min={0}
                  value={timeYears}
                  onChange={(e) => setTimeYears(e.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
                <div className="text-xs text-muted-foreground">Simple Interest</div>
                <div className="mt-1 text-xl font-bold text-foreground">
                  ₹{interestStats.si.toFixed(2)}
                </div>
              </div>
              <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
                <div className="text-xs text-muted-foreground">Compound Interest</div>
                <div className="mt-1 text-xl font-bold text-primary">
                  ₹{interestStats.ci.toFixed(2)}
                </div>
              </div>
              <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
                <div className="text-xs text-muted-foreground">CI − SI Difference</div>
                <div className="mt-1 text-xl font-bold text-foreground">
                  ₹{interestStats.diff.toFixed(2)}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {mode === "speed" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Gauge className="h-4 w-4 text-primary" />
              Speed, Distance &amp; Time Converter
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="apt-dist">Distance (km)</Label>
                <Input
                  id="apt-dist"
                  type="number"
                  min={0}
                  value={distanceKm}
                  onChange={(e) => setDistanceKm(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="apt-hrs">Time (Hours)</Label>
                <Input
                  id="apt-hrs"
                  type="number"
                  step="0.1"
                  min={0.01}
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-xl border border-border bg-muted/40 p-4 text-center">
              <div>
                <div className="text-xs text-muted-foreground">Speed (km/h)</div>
                <div className="mt-1 text-2xl font-extrabold text-primary">
                  {speedStats.kmh.toFixed(2)} km/h
                </div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Speed (m/s)</div>
                <div className="mt-1 text-2xl font-extrabold text-foreground">
                  {speedStats.ms.toFixed(2)} m/s
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="aptitude-calculator"
        title="How to Use the Aptitude Helper Calculator"
        steps={[
          "Select Profit & Loss %, Simple vs Compound Interest, or Speed/Distance/Time.",
          "Enter the values from your practice question.",
          "Verify your answer immediately including CI − SI difference and km/h to m/s conversion.",
        ]}
        faqs={[
          {
            question: "How do I convert km/h to m/s in aptitude exams?",
            answer:
              "Multiply speed in km/h by 5/18 to get m/s (and multiply m/s by 18/5 to get km/h).",
          },
          {
            question: "Does Compound Interest use annual compounding?",
            answer:
              "Yes, CI = P × (1 + R/100)^T − P for standard annual compounding.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/lcm-hcf-calculator", label: "LCM & HCF Calc" },
          { href: "/tools/mock-stopwatch", label: "Mock Lap Stopwatch" },
          { href: "/tools/omr-grader", label: "MCQ OMR Checker" },
        ]}
      />
    </div>
  );
}
