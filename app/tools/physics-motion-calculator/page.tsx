"use client";

import { useMemo, useState } from "react";
import { Compass } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type Mode = "projectile" | "suvat";

export default function PhysicsMotionCalculatorPage() {
  const [mode, setMode] = useState<Mode>("projectile");

  // Projectile state
  const [speed, setSpeed] = useState("25");
  const [angle, setAngle] = useState("45");
  const [gravity, setGravity] = useState("9.81");

  // SUVAT state
  const [uVal, setUVal] = useState("5");
  const [aVal, setAVal] = useState("2");
  const [tVal, setTVal] = useState("6");

  const projectileResult = useMemo(() => {
    const u = parseFloat(speed) || 0;
    const deg = parseFloat(angle) || 0;
    const g = Math.max(0.01, parseFloat(gravity) || 9.81);
    const rad = (deg * Math.PI) / 180;
    const sinA = Math.sin(rad);
    const cosA = Math.cos(rad);

    const ux = u * cosA;
    const uy = u * sinA;
    const timeOfFlight = (2 * uy) / g;
    const maxHeight = (uy * uy) / (2 * g);
    const range = (u * u * Math.sin(2 * rad)) / g;

    return {
      ux: ux.toFixed(3),
      uy: uy.toFixed(3),
      timeOfFlight: Math.max(0, timeOfFlight).toFixed(3),
      maxHeight: Math.max(0, maxHeight).toFixed(3),
      range: Math.max(0, range).toFixed(3),
    };
  }, [speed, angle, gravity]);

  const suvatResult = useMemo(() => {
    const u = parseFloat(uVal) || 0;
    const a = parseFloat(aVal) || 0;
    const t = Math.max(0, parseFloat(tVal) || 0);

    const v = u + a * t;
    const s = u * t + 0.5 * a * t * t;
    const vSq = v * v;
    const avgV = (u + v) / 2;

    return {
      v: v.toFixed(3),
      s: s.toFixed(3),
      vSq: vSq.toFixed(3),
      avgV: avgV.toFixed(3),
    };
  }, [uVal, aVal, tVal]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Kinematics &amp; Projectile Motion Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Instantly calculate Projectile Range, Max Height, Time of Flight, and 1D SUVAT equations for Class 11–12, JEE, and NEET Physics numericals.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant={mode === "projectile" ? "default" : "outline"}
          onClick={() => setMode("projectile")}
        >
          Projectile Motion (2D)
        </Button>
        <Button
          type="button"
          variant={mode === "suvat" ? "default" : "outline"}
          onClick={() => setMode("suvat")}
        >
          SUVAT Linear Motion (1D)
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Compass className="h-4 w-4 text-primary" />
            {mode === "projectile" ? "Projectile Parameters" : "SUVAT Parameters (Given u, a, t)"}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {mode === "projectile" ? (
            <>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">
                    Initial Speed u (m/s)
                  </label>
                  <Input
                    type="number"
                    value={speed}
                    onChange={(e) => setSpeed(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">
                    Launch Angle θ (degrees)
                  </label>
                  <Input
                    type="number"
                    value={angle}
                    onChange={(e) => setAngle(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">
                    Gravity g (m/s²)
                  </label>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      step="0.01"
                      value={gravity}
                      onChange={(e) => setGravity(e.target.value)}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setGravity(gravity === "10" ? "9.81" : "10")}
                    >
                      {gravity === "10" ? "9.81" : "10"}
                    </Button>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-border bg-muted/30 p-4">
                  <div className="text-xs text-muted-foreground">Time of Flight (T = 2u sinθ / g)</div>
                  <div className="mt-1 text-2xl font-extrabold text-primary">
                    {projectileResult.timeOfFlight} s
                  </div>
                </div>
                <div className="rounded-xl border border-border bg-muted/30 p-4">
                  <div className="text-xs text-muted-foreground">Max Height (H = u² sin²θ / 2g)</div>
                  <div className="mt-1 text-2xl font-extrabold text-primary">
                    {projectileResult.maxHeight} m
                  </div>
                </div>
                <div className="rounded-xl border border-border bg-muted/30 p-4">
                  <div className="text-xs text-muted-foreground">Horizontal Range (R = u² sin2θ / g)</div>
                  <div className="mt-1 text-2xl font-extrabold text-primary">
                    {projectileResult.range} m
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-border px-4 py-2.5 text-sm">
                  Horizontal Velocity (<span className="font-mono">uₓ = u cosθ</span>):{" "}
                  <span className="font-bold">{projectileResult.ux} m/s</span>
                </div>
                <div className="rounded-lg border border-border px-4 py-2.5 text-sm">
                  Initial Vertical Velocity (<span className="font-mono">uᵧ = u sinθ</span>):{" "}
                  <span className="font-bold">{projectileResult.uy} m/s</span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">
                    Initial Velocity u (m/s)
                  </label>
                  <Input
                    type="number"
                    value={uVal}
                    onChange={(e) => setUVal(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">
                    Acceleration a (m/s²)
                  </label>
                  <Input
                    type="number"
                    value={aVal}
                    onChange={(e) => setAVal(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">
                    Time t (seconds)
                  </label>
                  <Input
                    type="number"
                    min={0}
                    value={tVal}
                    onChange={(e) => setTVal(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-muted/30 p-4">
                  <div className="text-xs text-muted-foreground">Final Velocity (v = u + at)</div>
                  <div className="mt-1 text-2xl font-extrabold text-primary">
                    {suvatResult.v} m/s
                  </div>
                </div>
                <div className="rounded-xl border border-border bg-muted/30 p-4">
                  <div className="text-xs text-muted-foreground">Displacement (s = ut + ½at²)</div>
                  <div className="mt-1 text-2xl font-extrabold text-primary">
                    {suvatResult.s} m
                  </div>
                </div>
                <div className="rounded-lg border border-border px-4 py-2.5 text-sm">
                  <span className="font-mono">v² = u² + 2as</span>:{" "}
                  <span className="font-bold">{suvatResult.vSq} m²/s²</span>
                </div>
                <div className="rounded-lg border border-border px-4 py-2.5 text-sm">
                  Average Velocity (<span className="font-mono">(u+v)/2</span>):{" "}
                  <span className="font-bold">{suvatResult.avgV} m/s</span>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="physics-motion-calculator"
        title="How to Use the Kinematics & Projectile Motion Calculator"
        steps={[
          "Select Projectile Motion (2D) or SUVAT Linear Motion (1D).",
          "Enter Initial Speed, Launch Angle (degrees), and Gravity (9.81 or 10 m/s²).",
          "Read Time of Flight, Maximum Height, Range, and velocity components immediately.",
        ]}
        faqs={[
          {
            question: "At what launch angle is Projectile Range maximum?",
            answer:
              "On level ground without air resistance, Horizontal Range R is maximum at 45 degrees because sin(2 × 45°) = sin(90°) = 1.",
          },
          {
            question: "Can I use g = 10 m/s² like in JEE/NEET exams?",
            answer:
              "Yes, click the quick toggle button next to the Gravity field to switch between 9.81 and 10 m/s².",
          },
        ]}
        relatedLinks={[
          { href: "/tools/trig-calculator", label: "Trigonometry Calculator" },
          { href: "/tools/vector-calculator", label: "Vector Calculator" },
          { href: "/tools/formula-cheatsheet", label: "Formula Cheat Sheet" },
        ]}
      />
    </div>
  );
}
