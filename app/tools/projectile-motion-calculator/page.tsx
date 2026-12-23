"use client";

import { useMemo, useState } from "react";
import { Compass } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function ProjectileMotionCalculatorPage() {
  const [speed, setSpeed] = useState("25"); // m/s
  const [angleDeg, setAngleDeg] = useState("45"); // degrees
  const [gravity, setGravity] = useState("9.8"); // m/s^2

  const result = useMemo(() => {
    const u = Math.max(0, parseFloat(speed) || 0);
    const theta = Math.min(90, Math.max(0, parseFloat(angleDeg) || 0)) * (Math.PI / 180);
    const g = Math.max(0.1, parseFloat(gravity) || 9.8);

    const ux = u * Math.cos(theta);
    const uy = u * Math.sin(theta);

    const timeOfFlight = (2 * uy) / g;
    const maxHeight = (uy * uy) / (2 * g);
    const range = (u * u * Math.sin(2 * theta)) / g;

    return {
      ux: ux.toFixed(2),
      uy: uy.toFixed(2),
      timeOfFlight: timeOfFlight.toFixed(3),
      maxHeight: maxHeight.toFixed(3),
      range: range.toFixed(3),
    };
  }, [speed, angleDeg, gravity]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Projectile Motion Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Horizontal Range (<span className="font-mono">R</span>), Maximum Height (<span className="font-mono">H</span>), and Time of Flight (<span className="font-mono">T</span>).
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Compass className="h-4 w-4 text-primary" />
              Launch Parameters
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Speed u (m/s)</label>
                <Input type="number" min={0} value={speed} onChange={(e) => setSpeed(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Angle θ (°)</label>
                <Input type="number" min={0} max={90} value={angleDeg} onChange={(e) => setAngleDeg(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Gravity g (m/s²)</label>
                <Input type="number" min={0.1} step="0.1" value={gravity} onChange={(e) => setGravity(e.target.value)} />
              </div>
            </div>
            <div className="rounded-lg border border-border bg-muted/30 p-3 text-xs text-muted-foreground">
              Components: uₓ = {result.ux} m/s | uᵧ = {result.uy} m/s
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Trajectory Results</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary/10 p-3">
              <div className="text-xs text-muted-foreground">Range (R)</div>
              <div className="mt-1 text-xl font-extrabold text-primary">{result.range} m</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-3">
              <div className="text-xs text-muted-foreground">Max Height (H)</div>
              <div className="mt-1 text-xl font-extrabold text-foreground">{result.maxHeight} m</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-3">
              <div className="text-xs text-muted-foreground">Flight Time (T)</div>
              <div className="mt-1 text-xl font-extrabold text-foreground">{result.timeOfFlight} s</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="projectile-motion-calculator"
        title="How to Solve Projectile Motion Numericals"
        steps={[
          "Enter launch speed u (m/s), launch angle θ (0–90°), and gravitational acceleration g.",
          "Inspect horizontal/vertical velocity components along with Range, Max Height, and Time of Flight.",
        ]}
        faqs={[
          {
            question: "At what angle is horizontal range maximum?",
            answer: "Assuming level ground and no air drag, range R = u²sin(2θ)/g is maximum at θ = 45°.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/physics-motion-calculator", label: "Equations of Motion Calculator" },
          { href: "/tools/circular-motion-calculator", label: "Circular Motion & Banking Angle" },
        ]}
      />
    </div>
  );
}
