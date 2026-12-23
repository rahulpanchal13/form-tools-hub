"use client";

import { useMemo, useState } from "react";
import { Sparkles } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function SnellsLawCalculatorPage() {
  const [n1, setN1] = useState("1.50"); // Glass
  const [n2, setN2] = useState("1.00"); // Air
  const [theta1Deg, setTheta1Deg] = useState("30");

  const result = useMemo(() => {
    const idx1 = Math.max(1, parseFloat(n1) || 1);
    const idx2 = Math.max(1, parseFloat(n2) || 1);
    const incDeg = Math.min(90, Math.max(0, parseFloat(theta1Deg) || 0));
    const sinInc = Math.sin((incDeg * Math.PI) / 180);
    const sinRef = (idx1 / idx2) * sinInc;

    const criticalAngle =
      idx1 > idx2 ? ((Math.asin(idx2 / idx1) * 180) / Math.PI).toFixed(2) + "°" : "N/A (n₁ ≤ n₂)";

    if (sinRef > 1) {
      return {
        theta2: "Total Internal Reflection (TIR)",
        criticalAngle,
        tir: true,
        relIndex: (idx2 / idx1).toFixed(4),
      };
    }

    const refDeg = (Math.asin(sinRef) * 180) / Math.PI;
    return {
      theta2: `${refDeg.toFixed(2)}°`,
      criticalAngle,
      tir: false,
      relIndex: (idx2 / idx1).toFixed(4),
    };
  }, [n1, n2, theta1Deg]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Snell&apos;s Law &amp; Critical Angle (TIR) Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Solve <span className="font-mono">n₁ sin(θ₁) = n₂ sin(θ₂)</span>, Critical Angle (<span className="font-mono">θ_c</span>), and check Total Internal Reflection (TIR) for Ray Optics.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" onClick={() => { setN1("1.00"); setN2("1.50"); }}>
          Air → Glass (1.00 → 1.50)
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={() => { setN1("1.50"); setN2("1.00"); }}>
          Glass → Air (1.50 → 1.00)
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={() => { setN1("1.33"); setN2("1.00"); }}>
          Water → Air (1.33 → 1.00)
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Sparkles className="h-4 w-4 text-primary" />
            Refraction Parameters
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Incident Medium n₁</label>
              <Input type="number" step="0.01" min={1} value={n1} onChange={(e) => setN1(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Refracting Medium n₂</label>
              <Input type="number" step="0.01" min={1} value={n2} onChange={(e) => setN2(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Angle of Incidence θ₁ (°)</label>
              <Input type="number" step="any" min={0} max={90} value={theta1Deg} onChange={(e) => setTheta1Deg(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Angle of Refraction (θ₂)</div>
              <div className={`mt-1 text-xl font-extrabold ${result.tir ? "text-destructive" : "text-primary"}`}>
                {result.theta2}
              </div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Critical Angle (θ_c)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.criticalAngle}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Relative Index (n₂ / n₁)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.relIndex}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="snells-law-calculator"
        title="How to Use the Snell's Law & Critical Angle Calculator"
        steps={[
          "Pick a preset (Air → Glass, Glass → Air, Water → Air) or enter custom refractive indices n₁ and n₂.",
          "Enter the Angle of Incidence θ₁ in degrees (0° to 90°).",
          "Read the Angle of Refraction θ₂ and Critical Angle θ_c, or see if Total Internal Reflection occurs.",
        ]}
        faqs={[
          {
            question: "When does Total Internal Reflection (TIR) happen?",
            answer:
              "TIR happens when light travels from a denser medium (n₁ > n₂) and the incidence angle θ₁ exceeds the Critical Angle θ_c.",
          },
          {
            question: "What is the refractive index of Glass and Water?",
            answer: "Crown Glass is approximately 1.50 and Water is 1.33.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/optics-lens-calculator", label: "Optics Lens & Mirror" },
          { href: "/tools/wave-frequency-calculator", label: "Wave & Photon Energy" },
          { href: "/tools/trig-calculator", label: "Trigonometry Calculator" },
        ]}
      />
    </div>
  );
}
