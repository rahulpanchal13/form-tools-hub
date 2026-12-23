"use client";

import { useMemo, useState } from "react";
import { Zap } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function FaradayEmfCalculatorPage() {
  const [turns, setTurns] = useState("100");
  const [deltaPhi, setDeltaPhi] = useState("0.04"); // Webers
  const [deltaT, setDeltaT] = useState("0.2"); // sec
  const [resOhm, setResOhm] = useState("5"); // Ohm

  const res = useMemo(() => {
    const n = Math.max(1, parseFloat(turns) || 1);
    const dPhi = Math.abs(parseFloat(deltaPhi) || 0);
    const dt = Math.max(1e-6, parseFloat(deltaT) || 1);
    const r = Math.max(1e-4, parseFloat(resOhm) || 1);

    const emf = (n * dPhi) / dt;
    const current = emf / r;
    const charge = (n * dPhi) / r;

    return {
      emf: emf.toFixed(3),
      current: current.toFixed(3),
      charge: charge.toFixed(4),
    };
  }, [turns, deltaPhi, deltaT, resOhm]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Faraday Electromagnetic Induction (EMF) Calc
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Induced EMF (<span className="font-mono">N·ΔΦ/Δt</span>), Current (<span className="font-mono">I</span>), and Total Charge Flown (<span className="font-mono">ΔQ = N·ΔΦ/R</span>).
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Zap className="h-4 w-4 text-primary" />
            Coil &amp; Magnetic Flux Change
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-4">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Turns (N)</label>
            <Input type="number" min={1} value={turns} onChange={(e) => setTurns(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Flux Change |ΔΦ| (Wb)</label>
            <Input type="number" step="0.01" value={deltaPhi} onChange={(e) => setDeltaPhi(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Time Δt (s)</label>
            <Input type="number" min={0.001} step="0.05" value={deltaT} onChange={(e) => setDeltaT(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Loop Resistance R (Ω)</label>
            <Input type="number" min={0.01} value={resOhm} onChange={(e) => setResOhm(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-primary/10 p-4">
          <div className="text-xs text-muted-foreground">Induced EMF (|e|)</div>
          <div className="text-2xl font-extrabold text-primary">{res.emf} V</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Induced Current (I)</div>
          <div className="text-2xl font-extrabold text-foreground">{res.current} A</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Charge Flown (ΔQ)</div>
          <div className="text-2xl font-extrabold text-foreground">{res.charge} C</div>
        </div>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="faraday-emf-calculator"
        title="How Induced Charge Is Independent of Time"
        steps={[
          "Enter coil turns N, flux change ΔΦ (Webers), duration Δt, and circuit resistance R.",
          "Notice ΔQ = N·ΔΦ / R does not depend on how fast Δt occurs.",
        ]}
        faqs={[
          {
            question: "What does the negative sign in e = −N dΦ/dt represent?",
            answer: "Lenz's Law: induced EMF opposes the change in magnetic flux that produces it.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/inductor-coupling-calculator", label: "Inductor Coupling & ½LI² Calc" },
          { href: "/tools/solenoid-field-calculator", label: "Solenoid & Toroid Magnetic Field" },
        ]}
      />
    </div>
  );
}
