"use client";

import { useMemo, useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function CollisionMomentumCalculatorPage() {
  const [m1, setM1] = useState("2");
  const [u1, setU1] = useState("10");
  const [m2, setM2] = useState("3");
  const [u2, setU2] = useState("0");
  const [restitutionE, setRestitutionE] = useState("1"); // 1 = elastic, 0 = perfectly inelastic

  const result = useMemo(() => {
    const mass1 = Math.max(0.001, parseFloat(m1) || 1);
    const vel1 = parseFloat(u1) || 0;
    const mass2 = Math.max(0.001, parseFloat(m2) || 1);
    const vel2 = parseFloat(u2) || 0;
    const e = Math.min(1, Math.max(0, parseFloat(restitutionE) || 0));

    const totalM = mass1 + mass2;
    const pInit = mass1 * vel1 + mass2 * vel2;
    const v1 = (mass1 * vel1 + mass2 * vel2 - mass2 * e * (vel1 - vel2)) / totalM;
    const v2 = (mass1 * vel1 + mass2 * vel2 + mass1 * e * (vel1 - vel2)) / totalM;

    const keInit = 0.5 * mass1 * vel1 * vel1 + 0.5 * mass2 * vel2 * vel2;
    const keFinal = 0.5 * mass1 * v1 * v1 + 0.5 * mass2 * v2 * v2;
    const keLoss = Math.max(0, keInit - keFinal);

    return {
      v1: v1.toFixed(3),
      v2: v2.toFixed(3),
      pInit: pInit.toFixed(2),
      keLoss: keLoss.toFixed(2),
    };
  }, [m1, u1, m2, u2, restitutionE]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Momentum &amp; 1D Collision Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Solve 1D Elastic (<span className="font-mono">e = 1</span>) and Inelastic (<span className="font-mono">0 ≤ e &lt; 1</span>) collisions for final velocities and Kinetic Energy lost.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <ArrowLeftRight className="h-4 w-4 text-primary" />
            Masses, Initial Velocities &amp; Restitution
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-5">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Mass m₁ (kg)</label>
              <Input type="number" step="any" min={0.01} value={m1} onChange={(e) => setM1(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Initial u₁ (m/s)</label>
              <Input type="number" step="any" value={u1} onChange={(e) => setU1(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Mass m₂ (kg)</label>
              <Input type="number" step="any" min={0.01} value={m2} onChange={(e) => setM2(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Initial u₂ (m/s)</label>
              <Input type="number" step="any" value={u2} onChange={(e) => setU2(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Restitution e (0–1)</label>
              <Input type="number" step="0.1" min={0} max={1} value={restitutionE} onChange={(e) => setRestitutionE(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Final Velocity v₁</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.v1} m/s</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Final Velocity v₂</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.v2} m/s</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Total Momentum</div>
              <div className="mt-1 text-xl font-extrabold text-foreground">{result.pInit} kg·m/s</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">KE Lost</div>
              <div className="mt-1 text-xl font-extrabold text-foreground">{result.keLoss} J</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="collision-momentum-calculator"
        title="How to Solve 1D Collisions"
        steps={[
          "Enter Masses m₁, m₂ (kg) and Initial Velocities u₁, u₂ (m/s).",
          "Set Coefficient of Restitution e (1 for Elastic, 0 for Perfectly Inelastic).",
        ]}
        faqs={[
          { question: "Is Momentum conserved in Inelastic collisions?", answer: "Yes, total linear momentum is conserved in all collisions without external force." },
        ]}
        relatedLinks={[
          { href: "/tools/work-energy-calculator", label: "Work, Power & Energy" },
          { href: "/tools/physics-motion-calculator", label: "Kinematics & Projectile" },
        ]}
      />
    </div>
  );
}
