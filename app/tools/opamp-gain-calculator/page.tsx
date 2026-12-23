"use client";

import { useMemo, useState } from "react";
import { Activity } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type Config = "inverting" | "non-inverting";

export default function OpampGainCalculatorPage() {
  const [config, setConfig] = useState<Config>("inverting");
  const [rInKohm, setRInKohm] = useState("10");
  const [rFKohm, setRFKohm] = useState("100");
  const [vIn, setVIn] = useState("0.5");

  const result = useMemo(() => {
    const rin = Math.max(0.001, parseFloat(rInKohm) || 1);
    const rf = Math.max(0, parseFloat(rFKohm) || 0);
    const vin = parseFloat(vIn) || 0;

    const gain = config === "inverting" ? -(rf / rin) : 1 + rf / rin;
    const vOut = gain * vin;
    const db = Math.abs(gain) > 0 ? 20 * Math.log10(Math.abs(gain)) : 0;

    return {
      gain: gain.toFixed(2),
      vOut: vOut.toFixed(3),
      db: db.toFixed(2),
    };
  }, [config, rInKohm, rFKohm, vIn]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Op-Amp Gain (Inverting &amp; Non-Inverting) Calc
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate Closed-Loop Voltage Gain (<span className="font-mono">A_v</span>), Output Voltage (<span className="font-mono">V_out</span>), and Gain in dB for Analog Electronics labs.
        </p>
      </div>

      <div className="flex gap-2">
        <Button type="button" variant={config === "inverting" ? "default" : "outline"} onClick={() => setConfig("inverting")}>
          Inverting (−Rf / Rin)
        </Button>
        <Button type="button" variant={config === "non-inverting" ? "default" : "outline"} onClick={() => setConfig("non-inverting")}>
          Non-Inverting (1 + Rf / R1)
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Activity className="h-4 w-4 text-primary" />
            Amplifier Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                {config === "inverting" ? "Input Resistor Rin (kΩ)" : "Ground Resistor R1 (kΩ)"}
              </label>
              <Input type="number" step="any" min={0.001} value={rInKohm} onChange={(e) => setRInKohm(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Feedback Resistor Rf (kΩ)</label>
              <Input type="number" step="any" min={0} value={rFKohm} onChange={(e) => setRFKohm(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Input Voltage Vin (V)</label>
              <Input type="number" step="any" value={vIn} onChange={(e) => setVIn(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Voltage Gain (A_v)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.gain}×</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Output Voltage (V_out)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.vOut} V</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Gain in Decibels</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.db} dB</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="opamp-gain-calculator"
        title="How to Use the Op-Amp Gain Calculator"
        steps={[
          "Select Inverting (−Rf/Rin) or Non-Inverting (1 + Rf/R1) amplifier mode.",
          "Enter Rin/R1 (kΩ), Feedback Resistor Rf (kΩ), and Input Voltage Vin (V).",
          "Read Closed-Loop Gain, V_out, and dB gain immediately.",
        ]}
        faqs={[
          {
            question: "What does the negative sign in Inverting Gain mean?",
            answer: "It indicates a 180° phase inversion between input and output signals.",
          },
          {
            question: "What is a Voltage Follower?",
            answer: "A Non-Inverting Op-Amp with Rf = 0 (gain = +1) used as a high-impedance buffer.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/timer-555-calculator", label: "555 Timer IC Calculator" },
          { href: "/tools/voltage-divider-calculator", label: "Voltage & Current Divider" },
          { href: "/tools/resistor-ohms-calculator", label: "Resistor & Ohm's Law" },
        ]}
      />
    </div>
  );
}
