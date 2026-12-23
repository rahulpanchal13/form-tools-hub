"use client";

import { useMemo, useState } from "react";
import { Waves } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function PumpPowerCalculatorPage() {
  const [flowLps, setFlowLps] = useState("25"); // L/s
  const [headM, setHeadM] = useState("30"); // m
  const [effPct, setEffPct] = useState("75"); // %
  const [density, setDensity] = useState("1000"); // kg/m^3

  const res = useMemo(() => {
    const q = Math.max(0, (parseFloat(flowLps) || 0) / 1000); // m^3/s
    const h = Math.max(0, parseFloat(headM) || 0);
    const eta = Math.min(100, Math.max(1, parseFloat(effPct) || 75)) / 100;
    const rho = Math.max(1, parseFloat(density) || 1000);

    const hydKw = (rho * 9.81 * q * h) / 1000;
    const shaftKw = hydKw / eta;
    const shaftHp = shaftKw / 0.7457;

    return {
      hydKw: hydKw.toFixed(3),
      shaftKw: shaftKw.toFixed(3),
      shaftHp: shaftHp.toFixed(2),
    };
  }, [flowLps, headM, effPct, density]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Hydraulic Pump Power &amp; Head Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Hydraulic Power (<span className="font-mono">ρgQH</span>) and required Shaft Power in kW and HP.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Waves className="h-4 w-4 text-primary" />
            Pump Operating Parameters
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-4">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Flow Rate Q (L/s)</label>
            <Input type="number" min={0} value={flowLps} onChange={(e) => setFlowLps(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Total Head H (m)</label>
            <Input type="number" min={0} value={headM} onChange={(e) => setHeadM(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Efficiency η (%)</label>
            <Input type="number" min={1} max={100} value={effPct} onChange={(e) => setEffPct(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Density ρ (kg/m³)</label>
            <Input type="number" min={1} value={density} onChange={(e) => setDensity(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-primary/10 p-4">
          <div className="text-xs text-muted-foreground">Shaft Power (kW)</div>
          <div className="text-2xl font-extrabold text-primary">{res.shaftKw} kW</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Shaft Power (HP)</div>
          <div className="text-2xl font-extrabold text-foreground">{res.shaftHp} HP</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Hydraulic Power</div>
          <div className="text-2xl font-extrabold text-foreground">{res.hydKw} kW</div>
        </div>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="pump-power-calculator"
        title="How Hydraulic & Shaft Pump Power Are Computed"
        steps={[
          "Enter flow rate Q in Liters/sec, head H in meters, efficiency %, and fluid density.",
          "Shaft Power = Hydraulic Power / η, where 1 HP ≈ 0.7457 kW.",
        ]}
        faqs={[
          {
            question: "What is 1000 L/s in m³/s?",
            answer: "1 m³/s equals 1000 L/s.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/fluid-mechanics-calculator", label: "Bernoulli & Continuity Calculator" },
          { href: "/tools/stokes-reynolds-calculator", label: "Reynolds & Stokes Law Calc" },
        ]}
      />
    </div>
  );
}
