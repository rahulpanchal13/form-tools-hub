"use client";

import { useMemo, useState } from "react";
import { RefreshCw } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type Shape = "solid_sphere" | "hollow_sphere" | "disc_cylinder" | "thin_rod_center";

const SHAPES: { id: Shape; label: string; factor: number; formula: string }[] = [
  { id: "solid_sphere", label: "Solid Sphere", factor: 0.4, formula: "2/5 MR²" },
  { id: "hollow_sphere", label: "Hollow Sphere", factor: 2 / 3, formula: "2/3 MR²" },
  { id: "disc_cylinder", label: "Solid Disc / Cylinder", factor: 0.5, formula: "1/2 MR²" },
  { id: "thin_rod_center", label: "Thin Rod (Center)", factor: 1 / 12, formula: "1/12 ML²" },
];

export default function TorqueInertiaCalculatorPage() {
  const [shape, setShape] = useState<Shape>("solid_sphere");
  const [massKg, setMassKg] = useState("4");
  const [sizeM, setSizeM] = useState("0.5"); // Radius R or Length L
  const [omega, setOmega] = useState("10"); // rad/s
  const [forceN, setForceN] = useState("20");
  const [angleDeg, setAngleDeg] = useState("90");

  const result = useMemo(() => {
    const m = Math.max(0, parseFloat(massKg) || 0);
    const r = Math.max(0, parseFloat(sizeM) || 0);
    const w = parseFloat(omega) || 0;
    const f = parseFloat(forceN) || 0;
    const deg = parseFloat(angleDeg) || 90;

    const selected = SHAPES.find((s) => s.id === shape) ?? SHAPES[0];
    const inertia = selected.factor * m * r * r;
    const angMom = inertia * w;
    const rotKe = 0.5 * inertia * w * w;
    const torque = r * f * Math.sin((deg * Math.PI) / 180);

    return {
      formula: selected.formula,
      inertia: inertia.toFixed(4),
      angMom: angMom.toFixed(3),
      rotKe: rotKe.toFixed(3),
      torque: torque.toFixed(3),
    };
  }, [shape, massKg, sizeM, omega, forceN, angleDeg]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Torque, Angular Momentum &amp; Moment of Inertia
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Moment of Inertia (<span className="font-mono">I</span>), Angular Momentum (<span className="font-mono">L = Iω</span>), Rotational KE (<span className="font-mono">½Iω²</span>), and Torque (<span className="font-mono">τ = rF sinθ</span>).
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {SHAPES.map((s) => (
          <Button
            key={s.id}
            type="button"
            size="sm"
            variant={shape === s.id ? "default" : "outline"}
            onClick={() => setShape(s.id)}
          >
            {s.label} ({s.formula})
          </Button>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <RefreshCw className="h-4 w-4 text-primary" />
            Rotational Dynamics Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3 md:grid-cols-5">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Mass M (kg)</label>
              <Input type="number" step="any" min={0} value={massKg} onChange={(e) => setMassKg(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                {shape === "thin_rod_center" ? "Length L (m)" : "Radius R (m)"}
              </label>
              <Input type="number" step="any" min={0} value={sizeM} onChange={(e) => setSizeM(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Angular Speed ω (rad/s)</label>
              <Input type="number" step="any" value={omega} onChange={(e) => setOmega(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Applied Force F (N)</label>
              <Input type="number" step="any" value={forceN} onChange={(e) => setForceN(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Angle θ (deg)</label>
              <Input type="number" step="any" value={angleDeg} onChange={(e) => setAngleDeg(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Moment of Inertia ({result.formula})</div>
              <div className="mt-1 text-xl font-extrabold text-primary">{result.inertia} kg·m²</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Angular Momentum (Iω)</div>
              <div className="mt-1 text-xl font-extrabold text-foreground">{result.angMom} J·s</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Rotational KE (½Iω²)</div>
              <div className="mt-1 text-xl font-extrabold text-foreground">{result.rotKe} J</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Torque (τ = rF sinθ)</div>
              <div className="mt-1 text-xl font-extrabold text-primary">{result.torque} N·m</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="torque-inertia-calculator"
        title="How to Use the Torque & Moment of Inertia Calculator"
        steps={[
          "Choose a standard rigid body shape (Solid Sphere, Hollow Sphere, Disc/Cylinder, or Thin Rod).",
          "Enter Mass M (kg), Radius R or Length L (m), and Angular Speed ω (rad/s).",
          "Optionally enter Force F and Angle θ to compute Torque τ.",
        ]}
        faqs={[
          {
            question: "Which has greater Moment of Inertia for the same Mass & Radius: Solid or Hollow Sphere?",
            answer:
              "A Hollow Sphere (2/3 MR² ≈ 0.667 MR²) has greater Moment of Inertia than a Solid Sphere (2/5 MR² = 0.4 MR²).",
          },
          {
            question: "What is the SI unit of Moment of Inertia?",
            answer: "kg·m² (kilogram-meter squared).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/work-energy-calculator", label: "Work, Power & Energy" },
          { href: "/tools/physics-motion-calculator", label: "Kinematics & Projectile" },
          { href: "/tools/vector-calculator", label: "Vector Calculator" },
        ]}
      />
    </div>
  );
}
