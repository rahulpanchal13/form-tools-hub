"use client";

import { useMemo, useState } from "react";
import { Triangle } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function cleanTrig(val: number): string {
  if (Math.abs(val) < 1e-10) return "0";
  if (Math.abs(val) > 1e10) return "Undefined (∞)";
  return Number(val.toFixed(4)).toString();
}

const STANDARD_ANGLES = [
  { deg: "0°", rad: "0", sin: "0", cos: "1", tan: "0" },
  { deg: "30°", rad: "π/6", sin: "1/2", cos: "√3/2", tan: "1/√3" },
  { deg: "45°", rad: "π/4", sin: "1/√2", cos: "1/√2", tan: "1" },
  { deg: "60°", rad: "π/3", sin: "√3/2", cos: "1/2", tan: "√3" },
  { deg: "90°", rad: "π/2", sin: "1", cos: "0", tan: "∞" },
  { deg: "180°", rad: "π", sin: "0", cos: "-1", tan: "0" },
];

export default function TrigCalculatorPage() {
  const [angle, setAngle] = useState("45");
  const [unit, setUnit] = useState<"deg" | "rad">("deg");

  const stats = useMemo(() => {
    const val = Number(angle) || 0;
    const rad = unit === "deg" ? (val * Math.PI) / 180 : val;
    const deg = unit === "deg" ? val : (val * 180) / Math.PI;

    const s = Math.sin(rad);
    const c = Math.cos(rad);
    const t = Math.abs(c) < 1e-10 ? Infinity : s / c;
    const cosec = Math.abs(s) < 1e-10 ? Infinity : 1 / s;
    const sec = Math.abs(c) < 1e-10 ? Infinity : 1 / c;
    const cot = Math.abs(s) < 1e-10 ? Infinity : c / s;

    return {
      deg: Number(deg.toFixed(4)),
      rad: Number(rad.toFixed(4)),
      ratios: [
        { label: "sin(θ)", val: cleanTrig(s) },
        { label: "cos(θ)", val: cleanTrig(c) },
        { label: "tan(θ)", val: cleanTrig(t) },
        { label: "cosec(θ)", val: cleanTrig(cosec) },
        { label: "sec(θ)", val: cleanTrig(sec) },
        { label: "cot(θ)", val: cleanTrig(cot) },
      ],
    };
  }, [angle, unit]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Trigonometry Values &amp; Standard Angles Table
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate sin, cos, tan, cosec, sec, and cot for any angle in Degrees or
          Radians, plus a quick standard angles table.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 space-y-0">
          <CardTitle className="flex items-center gap-2 text-base">
            <Triangle className="h-4 w-4 text-primary" />
            Enter Angle (θ)
          </CardTitle>
          <div className="flex gap-2">
            <Button
              type="button"
              size="sm"
              variant={unit === "deg" ? "default" : "outline"}
              onClick={() => setUnit("deg")}
            >
              Degrees (°)
            </Button>
            <Button
              type="button"
              size="sm"
              variant={unit === "rad" ? "default" : "outline"}
              onClick={() => setUnit("rad")}
            >
              Radians (rad)
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="flex flex-wrap items-end gap-4">
            <div className="w-40 space-y-1.5">
              <Label htmlFor="trig-ang">Angle ({unit})</Label>
              <Input
                id="trig-ang"
                type="number"
                step="any"
                value={angle}
                onChange={(e) => setAngle(e.target.value)}
                className="font-mono text-base font-bold"
              />
            </div>
            <div className="text-xs text-muted-foreground">
              {stats.deg}° = {stats.rad} rad
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {stats.ratios.map((r) => (
              <div
                key={r.label}
                className="rounded-lg border border-border bg-muted/30 p-3 text-center"
              >
                <div className="text-xs text-muted-foreground">{r.label}</div>
                <div className="mt-1 font-mono text-lg font-extrabold text-foreground">
                  {r.val}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Standard Trigonometry Table</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-center font-mono text-xs">
              <thead className="bg-muted/60">
                <tr>
                  <th className="border-b border-border px-3 py-2">Deg</th>
                  <th className="border-b border-border px-3 py-2">Rad</th>
                  <th className="border-b border-border px-3 py-2">sin</th>
                  <th className="border-b border-border px-3 py-2">cos</th>
                  <th className="border-b border-border px-3 py-2">tan</th>
                </tr>
              </thead>
              <tbody>
                {STANDARD_ANGLES.map((row) => (
                  <tr key={row.deg} className="border-b border-border last:border-0">
                    <td className="px-3 py-2 font-bold">{row.deg}</td>
                    <td className="px-3 py-2 text-muted-foreground">{row.rad}</td>
                    <td className="px-3 py-2">{row.sin}</td>
                    <td className="px-3 py-2">{row.cos}</td>
                    <td className="px-3 py-2">{row.tan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="trig-calculator"
        title="How to Find Trigonometric Ratios & Standard Values"
        steps={[
          "Enter any angle in Degrees or Radians.",
          "Instantly view all 6 trigonometric ratios: sin, cos, tan, cosec, sec, and cot.",
          "Use the Standard Angles table below for quick exam revision.",
        ]}
        faqs={[
          {
            question: "How do I convert Degrees to Radians?",
            answer: "Multiply degrees by π / 180 (e.g. 90° = π/2 ≈ 1.5708 rad).",
          },
          {
            question: "Why is tan(90°) undefined?",
            answer:
              "Because tan(θ) = sin(θ) / cos(θ) and cos(90°) = 0, dividing by zero is undefined.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/scientific-calculator", label: "Scientific Calculator" },
          { href: "/tools/geometry-calculator", label: "2D/3D Geometry Calc" },
          { href: "/tools/formula-cheatsheet", label: "Formula Cheat Sheet" },
        ]}
      />
    </div>
  );
}
