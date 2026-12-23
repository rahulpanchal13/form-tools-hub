"use client";

import { useMemo, useState } from "react";
import { Magnet } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function MagneticForceCalculatorPage() {
  const [chargeC, setChargeC] = useState("1.602e-19"); // Proton
  const [massKg, setMassKg] = useState("1.673e-27"); // Proton
  const [velocityMs, setVelocityMs] = useState("2e6");
  const [bTesla, setBTesla] = useState("0.5");
  const [angleDeg, setAngleDeg] = useState("90");

  const setProton = () => {
    setChargeC("1.602e-19");
    setMassKg("1.673e-27");
  };

  const setElectron = () => {
    setChargeC("1.602e-19");
    setMassKg("9.109e-31");
  };

  const result = useMemo(() => {
    const q = Math.abs(parseFloat(chargeC) || 0);
    const m = Math.max(1e-35, parseFloat(massKg) || 1.673e-27);
    const v = Math.max(0, parseFloat(velocityMs) || 0);
    const b = Math.max(1e-12, parseFloat(bTesla) || 0);
    const deg = parseFloat(angleDeg) || 90;
    const sinTheta = Math.abs(Math.sin((deg * Math.PI) / 180));

    const forceN = q * v * b * sinTheta;
    const radiusM = q > 0 ? (m * v * sinTheta) / (q * b) : 0;
    const cyclotronFreqHz = q > 0 ? (q * b) / (2 * Math.PI * m) : 0;

    return {
      forceN: forceN.toExponential(3),
      radiusM: radiusM < 0.01 || radiusM > 1000 ? radiusM.toExponential(3) : radiusM.toFixed(4),
      freqMhz: (cyclotronFreqHz / 1e6).toFixed(3),
    };
  }, [chargeC, massKg, velocityMs, bTesla, angleDeg]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Magnetic Force &amp; Cyclotron Radius Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate Lorentz Magnetic Force (<span className="font-mono">F = qvB sinθ</span>), Cyclotron Radius (<span className="font-mono">r = mv/qB</span>), and Cyclotron Frequency for Class 12, JEE, and NEET.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" onClick={setProton}>
          Preset: Proton (p⁺)
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={setElectron}>
          Preset: Electron (e⁻)
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Magnet className="h-4 w-4 text-primary" />
            Particle &amp; Magnetic Field Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3 md:grid-cols-5">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Charge |q| (C)</label>
              <Input value={chargeC} onChange={(e) => setChargeC(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Mass m (kg)</label>
              <Input value={massKg} onChange={(e) => setMassKg(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Speed v (m/s)</label>
              <Input value={velocityMs} onChange={(e) => setVelocityMs(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Magnetic Field B (T)</label>
              <Input type="number" step="any" min={0} value={bTesla} onChange={(e) => setBTesla(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Angle θ (deg)</label>
              <Input type="number" step="any" value={angleDeg} onChange={(e) => setAngleDeg(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Magnetic Force (F = qvB sinθ)</div>
              <div className="mt-1 text-xl font-extrabold text-primary">{result.forceN} N</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Cyclotron Radius (r)</div>
              <div className="mt-1 text-xl font-extrabold text-foreground">{result.radiusM} m</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Cyclotron Frequency (f)</div>
              <div className="mt-1 text-xl font-extrabold text-primary">{result.freqMhz} MHz</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="magnetic-force-calculator"
        title="How to Use the Magnetic Force & Cyclotron Calculator"
        steps={[
          "Select Preset: Proton or Electron, or enter custom Charge q (C) and Mass m (kg) in scientific notation (e.g. 1.602e-19).",
          "Enter Particle Speed v (m/s), Magnetic Field B (Tesla), and Angle θ (degrees).",
          "Read Magnetic Force (N), Circular Path Radius (m), and Cyclotron Frequency (MHz).",
        ]}
        faqs={[
          {
            question: "What path does a charge follow when θ = 90°?",
            answer:
              "When velocity is perpendicular to a uniform magnetic field (θ = 90°), the particle moves in a circular path of radius r = mv / (qB).",
          },
          {
            question: "Does Cyclotron Frequency depend on particle speed?",
            answer: "No, non-relativistic cyclotron frequency f = qB / (2πm) is independent of speed and radius.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/capacitor-coulomb-calculator", label: "Capacitor & Coulomb's Law" },
          { href: "/tools/ac-circuit-calculator", label: "AC Circuit & RLC Resonance" },
          { href: "/tools/scientific-notation", label: "Scientific Notation" },
        ]}
      />
    </div>
  );
}
