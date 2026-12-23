"use client";

import { useMemo, useState } from "react";
import { Zap } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const K_COULOMB = 8.98755e9; // N·m²/C²

export default function CapacitorCoulombCalculatorPage() {
  // Coulomb Law (µC and m)
  const [q1Micro, setQ1Micro] = useState("4");
  const [q2Micro, setQ2Micro] = useState("6");
  const [distanceM, setDistanceM] = useState("0.3");

  // Capacitors (µF and V)
  const [capsRaw, setCapsRaw] = useState("10, 20, 30");
  const [voltage, setVoltage] = useState("12");

  const coulombResult = useMemo(() => {
    const q1 = (parseFloat(q1Micro) || 0) * 1e-6;
    const q2 = (parseFloat(q2Micro) || 0) * 1e-6;
    const r = Math.max(1e-6, parseFloat(distanceM) || 0.3);
    const force = (K_COULOMB * Math.abs(q1 * q2)) / (r * r);
    return {
      force: force >= 1000 || force < 0.01 ? force.toExponential(3) : force.toFixed(4),
      nature: (parseFloat(q1Micro) || 0) * (parseFloat(q2Micro) || 0) >= 0 ? "Repulsive" : "Attractive",
    };
  }, [q1Micro, q2Micro, distanceM]);

  const capResult = useMemo(() => {
    const caps = capsRaw
      .split(/[\s,]+/)
      .map((s) => parseFloat(s))
      .filter((n) => !Number.isNaN(n) && n > 0);
    const v = Math.max(0, parseFloat(voltage) || 0);
    if (caps.length === 0) return null;

    const parallelUf = caps.reduce((a, b) => a + b, 0);
    const seriesInv = caps.reduce((a, b) => a + 1 / b, 0);
    const seriesUf = seriesInv > 0 ? 1 / seriesInv : 0;

    const energyParallelMj = 0.5 * (parallelUf * 1e-6) * v * v * 1000;
    const energySeriesMj = 0.5 * (seriesUf * 1e-6) * v * v * 1000;

    return {
      parallelUf: parallelUf.toFixed(3),
      seriesUf: seriesUf.toFixed(3),
      energyParallelMj: energyParallelMj.toFixed(3),
      energySeriesMj: energySeriesMj.toFixed(3),
    };
  }, [capsRaw, voltage]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Capacitor &amp; Coulomb&apos;s Law Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Solve Class 12, JEE, and NEET Electrostatics numericals: Coulomb Force (<span className="font-mono">F = kq₁q₂/r²</span>), Series/Parallel Capacitance, and Energy Stored (<span className="font-mono">½CV²</span>).
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Zap className="h-4 w-4 text-primary" />
            1. Coulomb&apos;s Electrostatic Force
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Charge q₁ (µC)</label>
              <Input type="number" step="any" value={q1Micro} onChange={(e) => setQ1Micro(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Charge q₂ (µC)</label>
              <Input type="number" step="any" value={q2Micro} onChange={(e) => setQ2Micro(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Distance r (meters)</label>
              <Input type="number" step="any" min={0.0001} value={distanceM} onChange={(e) => setDistanceM(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Electrostatic Force (F)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{coulombResult.force} N</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Interaction Type</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{coulombResult.nature}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">2. Series &amp; Parallel Capacitors + Stored Energy</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                Capacitors in µF (comma-separated)
              </label>
              <Input value={capsRaw} onChange={(e) => setCapsRaw(e.target.value)} placeholder="10, 20, 30" />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Supply Voltage V (Volts)</label>
              <Input type="number" min={0} value={voltage} onChange={(e) => setVoltage(e.target.value)} />
            </div>
          </div>

          {capResult && (
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <div className="text-xs text-muted-foreground">Parallel C_eq</div>
                <div className="mt-1 text-xl font-extrabold text-primary">{capResult.parallelUf} µF</div>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <div className="text-xs text-muted-foreground">Series C_eq</div>
                <div className="mt-1 text-xl font-extrabold text-primary">{capResult.seriesUf} µF</div>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <div className="text-xs text-muted-foreground">Energy (Parallel)</div>
                <div className="mt-1 text-xl font-extrabold text-foreground">{capResult.energyParallelMj} mJ</div>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <div className="text-xs text-muted-foreground">Energy (Series)</div>
                <div className="mt-1 text-xl font-extrabold text-foreground">{capResult.energySeriesMj} mJ</div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="capacitor-coulomb-calculator"
        title="How to Use the Capacitor & Coulomb's Law Calculator"
        steps={[
          "Enter charges q₁ and q₂ in microcoulombs (µC) and separation distance r in meters to find Coulomb Force.",
          "Enter capacitor values in µF separated by commas and supply voltage V.",
          "Read both Parallel and Series equivalent capacitance along with stored energy in millijoules (mJ).",
        ]}
        faqs={[
          {
            question: "How do capacitors combine in series vs parallel?",
            answer:
              "In Parallel, C_eq = C1 + C2 + ... In Series, 1/C_eq = 1/C1 + 1/C2 + ... (opposite of resistors).",
          },
          {
            question: "What value of Coulomb constant k is used?",
            answer: "Vacuum constant k = 8.98755 × 10⁹ N·m²/C² is used.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/resistor-ohms-calculator", label: "Resistor & Ohm's Law" },
          { href: "/tools/optics-lens-calculator", label: "Optics Lens & Mirror" },
          { href: "/tools/physics-motion-calculator", label: "Kinematics & Projectile" },
        ]}
      />
    </div>
  );
}
