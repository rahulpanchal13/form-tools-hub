"use client";

import { useMemo, useState } from "react";
import { Bolt } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const G = 9.81;

export default function WorkEnergyCalculatorPage() {
  // Work & Power
  const [forceN, setForceN] = useState("50");
  const [distM, setDistM] = useState("12");
  const [angleDeg, setAngleDeg] = useState("0");
  const [timeS, setTimeS] = useState("4");

  // KE & PE
  const [massKg, setMassKg] = useState("10");
  const [speedMs, setSpeedMs] = useState("8");
  const [heightM, setHeightM] = useState("5");

  const workResult = useMemo(() => {
    const f = parseFloat(forceN) || 0;
    const d = parseFloat(distM) || 0;
    const deg = parseFloat(angleDeg) || 0;
    const t = Math.max(0.0001, parseFloat(timeS) || 1);

    const work = f * d * Math.cos((deg * Math.PI) / 180);
    const power = work / t;

    return {
      work: work.toFixed(2),
      power: power.toFixed(2),
      hp: (power / 745.7).toFixed(4),
    };
  }, [forceN, distM, angleDeg, timeS]);

  const energyResult = useMemo(() => {
    const m = Math.max(0, parseFloat(massKg) || 0);
    const v = parseFloat(speedMs) || 0;
    const h = parseFloat(heightM) || 0;

    const ke = 0.5 * m * v * v;
    const pe = m * G * h;
    const total = ke + pe;

    return {
      ke: ke.toFixed(2),
      pe: pe.toFixed(2),
      total: total.toFixed(2),
    };
  }, [massKg, speedMs, heightM]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Work, Power &amp; Kinetic/Potential Energy Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Solve Work Done (<span className="font-mono">W = Fd cosθ</span>), Power (<span className="font-mono">W/t</span>), Kinetic Energy (<span className="font-mono">½mv²</span>), and Potential Energy (<span className="font-mono">mgh</span>).
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Bolt className="h-4 w-4 text-primary" />
            1. Mechanical Work &amp; Power
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Force F (N)</label>
              <Input type="number" step="any" value={forceN} onChange={(e) => setForceN(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Displacement d (m)</label>
              <Input type="number" step="any" value={distM} onChange={(e) => setDistM(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Angle θ (deg)</label>
              <Input type="number" step="any" value={angleDeg} onChange={(e) => setAngleDeg(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Time t (s)</label>
              <Input type="number" step="any" min={0.001} value={timeS} onChange={(e) => setTimeS(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Work Done (W)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{workResult.work} J</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Average Power (P)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{workResult.power} W</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Horsepower (hp)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{workResult.hp} hp</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">2. Kinetic &amp; Gravitational Potential Energy</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Mass m (kg)</label>
              <Input type="number" step="any" min={0} value={massKg} onChange={(e) => setMassKg(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Velocity v (m/s)</label>
              <Input type="number" step="any" value={speedMs} onChange={(e) => setSpeedMs(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Height h (m)</label>
              <Input type="number" step="any" value={heightM} onChange={(e) => setHeightM(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Kinetic Energy (½mv²)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{energyResult.ke} J</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Potential Energy (mgh)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{energyResult.pe} J</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Total Mechanical Energy</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{energyResult.total} J</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="work-energy-calculator"
        title="How to Use the Work, Power & Energy Calculator"
        steps={[
          "Enter Force (N), Displacement (m), Angle (degrees), and Time (s) to compute Work and Power.",
          "Enter Mass (kg), Speed (m/s), and Height (m) to compute Kinetic, Potential, and Total Mechanical Energy.",
          "Includes automatic Watts-to-Horsepower (1 hp = 745.7 W) conversion.",
        ]}
        faqs={[
          {
            question: "When is Mechanical Work Done zero even with non-zero Force?",
            answer:
              "When Force is perpendicular to Displacement (θ = 90°), cos(90°) = 0, so Work Done W = 0.",
          },
          {
            question: "What value of g is used for Potential Energy?",
            answer: "Standard Earth gravity g = 9.81 m/s² is used.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/physics-motion-calculator", label: "Kinematics & Projectile" },
          { href: "/tools/torque-inertia-calculator", label: "Torque & Moment of Inertia" },
          { href: "/tools/unit-converter", label: "Science Unit Converter" },
        ]}
      />
    </div>
  );
}
