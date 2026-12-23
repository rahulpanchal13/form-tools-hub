"use client";

import { useMemo, useState } from "react";
import { Cpu } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function VoltageDividerCalculatorPage() {
  // Voltage divider
  const [vIn, setVIn] = useState("12");
  const [r1V, setR1V] = useState("1000");
  const [r2V, setR2V] = useState("2000");

  // Current divider
  const [iTotal, setITotal] = useState("3"); // A
  const [r1I, setR1I] = useState("10");
  const [r2I, setR2I] = useState("20");

  const voltResult = useMemo(() => {
    const vin = parseFloat(vIn) || 0;
    const r1 = Math.max(0, parseFloat(r1V) || 0);
    const r2 = Math.max(0, parseFloat(r2V) || 0);
    const sum = r1 + r2;
    const vOut = sum > 0 ? (vin * r2) / sum : 0;
    const currentMa = sum > 0 ? (vin / sum) * 1000 : 0;
    return {
      vOut: vOut.toFixed(3),
      vDropR1: (vin - vOut).toFixed(3),
      currentMa: currentMa.toFixed(3),
    };
  }, [vIn, r1V, r2V]);

  const currResult = useMemo(() => {
    const it = parseFloat(iTotal) || 0;
    const r1 = Math.max(0, parseFloat(r1I) || 0);
    const r2 = Math.max(0, parseFloat(r2I) || 0);
    const sum = r1 + r2;
    const i1 = sum > 0 ? (it * r2) / sum : 0;
    const i2 = sum > 0 ? (it * r1) / sum : 0;
    return {
      i1: i1.toFixed(3),
      i2: i2.toFixed(3),
    };
  }, [iTotal, r1I, r2I]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Voltage Divider &amp; Current Divider Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Solve Series Voltage Divider (<span className="font-mono">V_out = V_in · R₂/(R₁+R₂)</span>) and Parallel Current Divider circuits for Electronics &amp; Physics.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Cpu className="h-4 w-4 text-primary" />
            1. Series Voltage Divider
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Input Voltage V_in (V)</label>
              <Input type="number" step="any" value={vIn} onChange={(e) => setVIn(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Top Resistor R₁ (Ω)</label>
              <Input type="number" step="any" min={0} value={r1V} onChange={(e) => setR1V(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Bottom Resistor R₂ (Ω)</label>
              <Input type="number" step="any" min={0} value={r2V} onChange={(e) => setR2V(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Output Voltage (V_out across R₂)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{voltResult.vOut} V</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Drop across R₁</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{voltResult.vDropR1} V</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Series Current</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{voltResult.currentMa} mA</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">2. Parallel Current Divider (2 Branches)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Total Current I_total (A)</label>
              <Input type="number" step="any" value={iTotal} onChange={(e) => setITotal(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Branch 1 Resistor R₁ (Ω)</label>
              <Input type="number" step="any" min={0} value={r1I} onChange={(e) => setR1I(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Branch 2 Resistor R₂ (Ω)</label>
              <Input type="number" step="any" min={0} value={r2I} onChange={(e) => setR2I(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Current in R₁ (I₁ = I·R₂/(R₁+R₂))</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{currResult.i1} A</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Current in R₂ (I₂ = I·R₁/(R₁+R₂))</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{currResult.i2} A</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="voltage-divider-calculator"
        title="How to Use the Voltage & Current Divider Calculator"
        steps={[
          "For Voltage Divider, enter V_in, top resistor R₁, and bottom resistor R₂ to get V_out across R₂.",
          "For Current Divider, enter Total Current and parallel resistors R₁, R₂ to find branch currents I₁ and I₂.",
          "Great for Arduino/ESP32 sensor interfacing and Basic Electrical Engineering labs.",
        ]}
        faqs={[
          {
            question: "How do I step down 5V to 3.3V using a Voltage Divider?",
            answer: "Use R₁ = 1 kΩ (1000 Ω) and R₂ = 2 kΩ (2000 Ω) to get V_out ≈ 3.33 V.",
          },
          {
            question: "Which branch gets more current in a Current Divider?",
            answer: "The branch with the SMALLER resistance receives the larger share of the current.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/resistor-ohms-calculator", label: "Resistor & Ohm's Law" },
          { href: "/tools/wheatstone-bridge-calculator", label: "Wheatstone & Meter Bridge" },
          { href: "/tools/ac-circuit-calculator", label: "AC Circuit & RLC Resonance" },
        ]}
      />
    </div>
  );
}
