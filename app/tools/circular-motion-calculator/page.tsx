"use client";

import { useMemo, useState } from "react";
import { RotateCw } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const G = 9.81;

export default function CircularMotionCalculatorPage() {
  const [massKg, setMassKg] = useState("1000");
  const [speedMs, setSpeedMs] = useState("20");
  const [radiusM, setRadiusM] = useState("50");
  const [mu, setMu] = useState("0.4");

  const result = useMemo(() => {
    const m = Math.max(0, parseFloat(massKg) || 0);
    const v = Math.max(0, parseFloat(speedMs) || 0);
    const r = Math.max(0.01, parseFloat(radiusM) || 50);
    const friction = Math.max(0, parseFloat(mu) || 0);

    const ac = (v * v) / r;
    const fc = m * ac;
    const safeSpeedFlat = Math.sqrt(friction * r * G);
    const bankingDeg = (Math.atan((v * v) / (r * G)) * 180) / Math.PI;

    return {
      ac: ac.toFixed(2),
      fc: fc.toFixed(1),
      safeSpeedFlat: safeSpeedFlat.toFixed(2),
      bankingDeg: bankingDeg.toFixed(2),
    };
  }, [massKg, speedMs, radiusM, mu]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Circular Motion &amp; Banking of Roads Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Solve Centripetal Force (<span className="font-mono">mv²/r</span>), Max Safe Turning Speed (<span className="font-mono">√μrg</span>), and Ideal Banking Angle (<span className="font-mono">tanθ = v²/rg</span>).
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <RotateCw className="h-4 w-4 text-primary" />
            Motion &amp; Track Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Mass m (kg)</label>
              <Input type="number" step="any" min={0} value={massKg} onChange={(e) => setMassKg(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Speed v (m/s)</label>
              <Input type="number" step="any" min={0} value={speedMs} onChange={(e) => setSpeedMs(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Turn Radius r (m)</label>
              <Input type="number" step="any" min={0.1} value={radiusM} onChange={(e) => setRadiusM(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Friction Coefficient μ</label>
              <Input type="number" step="0.01" min={0} value={mu} onChange={(e) => setMu(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Centripetal Force (F_c)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.fc} N</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Centripetal Accel (v²/r)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.ac} m/s²</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Safe Speed Flat (√μrg)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.safeSpeedFlat} m/s</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Ideal Banking Angle (θ)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.bankingDeg}°</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="circular-motion-calculator"
        title="How to Use the Circular Motion & Banking Calculator"
        steps={[
          "Enter Mass (kg), Speed (m/s), Turn Radius (m), and Friction Coefficient μ.",
          "Read Centripetal Force, Acceleration, Maximum Safe Speed on a flat road, and Ideal Banking Angle.",
          "Useful for Class 11 Physics Laws of Motion and Civil/Highway Engineering.",
        ]}
        faqs={[
          {
            question: "Does the ideal banking angle depend on vehicle mass?",
            answer: "No, tan(θ) = v²/(rg) is independent of the vehicle's mass.",
          },
          {
            question: "How do I convert km/h to m/s?",
            answer: "Divide km/h by 3.6 (e.g. 72 km/h = 20 m/s).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/physics-motion-calculator", label: "Kinematics & Projectile" },
          { href: "/tools/work-energy-calculator", label: "Work, Power & Energy" },
          { href: "/tools/torque-inertia-calculator", label: "Torque & Moment of Inertia" },
        ]}
      />
    </div>
  );
}
