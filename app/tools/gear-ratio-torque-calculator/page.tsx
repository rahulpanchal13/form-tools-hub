"use client";

import { useMemo, useState } from "react";
import { Cog } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function GearRatioTorqueCalculatorPage() {
  const [z1, setZ1] = useState("18");
  const [z2, setZ2] = useState("54");
  const [inRpm, setInRpm] = useState("1500");
  const [inTorque, setInTorque] = useState("12");
  const [effPct, setEffPct] = useState("95");

  const res = useMemo(() => {
    const t1 = Math.max(1, parseFloat(z1) || 1);
    const t2 = Math.max(1, parseFloat(z2) || 1);
    const rpm = Math.max(0, parseFloat(inRpm) || 0);
    const tq = Math.max(0, parseFloat(inTorque) || 0);
    const eta = Math.min(100, Math.max(1, parseFloat(effPct) || 95)) / 100;

    const ratio = t2 / t1;
    const outRpm = rpm / ratio;
    const outTorque = tq * ratio * eta;

    return {
      ratio: ratio.toFixed(2),
      outRpm: outRpm.toFixed(1),
      outTorque: outTorque.toFixed(2),
    };
  }, [z1, z2, inRpm, inTorque, effPct]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Gear Ratio, Output RPM &amp; Torque Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Speed Reduction / Multiplication Ratio (<span className="font-mono">Z₂ / Z₁</span>), Output RPM, and Output Torque.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Cog className="h-4 w-4 text-primary" />
            Gear Pair Parameters
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-5">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Driver Teeth Z₁</label>
            <Input type="number" min={1} value={z1} onChange={(e) => setZ1(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Driven Teeth Z₂</label>
            <Input type="number" min={1} value={z2} onChange={(e) => setZ2(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Input RPM</label>
            <Input type="number" min={0} value={inRpm} onChange={(e) => setInRpm(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Input Torque (N·m)</label>
            <Input type="number" min={0} value={inTorque} onChange={(e) => setInTorque(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Efficiency (%)</label>
            <Input type="number" min={1} max={100} value={effPct} onChange={(e) => setEffPct(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-primary/10 p-4">
          <div className="text-xs text-muted-foreground">Gear Ratio (Z₂ : Z₁)</div>
          <div className="text-2xl font-extrabold text-primary">{res.ratio} : 1</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Output Speed</div>
          <div className="text-2xl font-extrabold text-foreground">{res.outRpm} RPM</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Output Torque</div>
          <div className="text-2xl font-extrabold text-foreground">{res.outTorque} N·m</div>
        </div>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="gear-ratio-torque-calculator"
        title="How Gear Ratio Trades Speed for Torque"
        steps={[
          "Enter Driver teeth Z₁, Driven teeth Z₂, input RPM, and input torque.",
          "A 3:1 reduction cuts RPM to 1/3 while multiplying torque by 3× (times efficiency).",
        ]}
        faqs={[
          {
            question: "What if Z₂ < Z₁?",
            answer: "It is an overdrive gear train: output RPM increases while output torque decreases.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/torque-inertia-calculator", label: "Torque & Moment of Inertia Calc" },
          { href: "/tools/circular-motion-calculator", label: "Circular Motion Calculator" },
        ]}
      />
    </div>
  );
}
