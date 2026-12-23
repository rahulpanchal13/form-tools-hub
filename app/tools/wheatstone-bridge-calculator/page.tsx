"use client";

import { useMemo, useState } from "react";
import { GitFork } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type Mode = "wheatstone" | "meter";

export default function WheatstoneBridgeCalculatorPage() {
  const [mode, setMode] = useState<Mode>("wheatstone");
  // Wheatstone R1/R2 = R3/R4 => R4 = R2*R3/R1
  const [r1, setR1] = useState("100");
  const [r2, setR2] = useState("200");
  const [r3, setR3] = useState("150");

  // Meter bridge: X = R * (100 - l) / l
  const [knownR, setKnownR] = useState("10");
  const [balanceL, setBalanceL] = useState("40");

  const wheatstoneResult = useMemo(() => {
    const a = Math.max(0.0001, parseFloat(r1) || 1);
    const b = Math.max(0, parseFloat(r2) || 0);
    const c = Math.max(0, parseFloat(r3) || 0);
    const r4 = (b * c) / a;
    return {
      r4: r4.toFixed(3),
      ratio: (b / a).toFixed(3),
    };
  }, [r1, r2, r3]);

  const meterResult = useMemo(() => {
    const r = Math.max(0, parseFloat(knownR) || 0);
    const l = Math.min(99.9, Math.max(0.1, parseFloat(balanceL) || 50));
    const x = (r * (100 - l)) / l;
    const xAlt = (r * l) / (100 - l);
    return {
      x: x.toFixed(3),
      xAlt: xAlt.toFixed(3),
      otherLen: (100 - l).toFixed(1),
    };
  }, [knownR, balanceL]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Wheatstone &amp; Meter Bridge Resistance Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Solve Balanced Wheatstone Bridge unknown resistance (<span className="font-mono">R₄ = R₂R₃/R₁</span>) and Class 12 Meter Bridge practicals (<span className="font-mono">X = R(100−l)/l</span>).
        </p>
      </div>

      <div className="flex gap-2">
        <Button type="button" variant={mode === "wheatstone" ? "default" : "outline"} onClick={() => setMode("wheatstone")}>
          Wheatstone Bridge (R₁, R₂, R₃ → R₄)
        </Button>
        <Button type="button" variant={mode === "meter" ? "default" : "outline"} onClick={() => setMode("meter")}>
          Meter Bridge (R, l cm → X)
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <GitFork className="h-4 w-4 text-primary" />
            {mode === "wheatstone" ? "Balanced Bridge Arms (Ω)" : "Meter Bridge Readings"}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {mode === "wheatstone" ? (
            <>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Arm R₁ (Ω)</label>
                  <Input type="number" step="any" min={0.01} value={r1} onChange={(e) => setR1(e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Arm R₂ (Ω)</label>
                  <Input type="number" step="any" min={0} value={r2} onChange={(e) => setR2(e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Arm R₃ (Ω)</label>
                  <Input type="number" step="any" min={0} value={r3} onChange={(e) => setR3(e.target.value)} />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-primary/10 p-4">
                  <div className="text-xs text-muted-foreground">Balanced Unknown R₄ (R₂·R₃ / R₁)</div>
                  <div className="mt-1 text-2xl font-extrabold text-primary">{wheatstoneResult.r4} Ω</div>
                </div>
                <div className="rounded-xl border border-border bg-muted/30 p-4">
                  <div className="text-xs text-muted-foreground">Bridge Ratio (R₂ / R₁)</div>
                  <div className="mt-1 text-2xl font-extrabold text-foreground">{wheatstoneResult.ratio}</div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Known Resistance Box R (Ω)</label>
                  <Input type="number" step="any" min={0} value={knownR} onChange={(e) => setKnownR(e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Null Point Length l (cm, 0–100)</label>
                  <Input type="number" step="any" min={0.1} max={99.9} value={balanceL} onChange={(e) => setBalanceL(e.target.value)} />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-primary/10 p-4">
                  <div className="text-xs text-muted-foreground">Unknown X (Right Gap: R(100−l)/l)</div>
                  <div className="mt-1 text-2xl font-extrabold text-primary">{meterResult.x} Ω</div>
                </div>
                <div className="rounded-xl border border-border bg-muted/30 p-4">
                  <div className="text-xs text-muted-foreground">If Unknown in Left Gap (R·l/(100−l))</div>
                  <div className="mt-1 text-2xl font-extrabold text-foreground">{meterResult.xAlt} Ω</div>
                  <div className="text-xs text-muted-foreground">100 − l = {meterResult.otherLen} cm</div>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="wheatstone-bridge-calculator"
        title="How to Use the Wheatstone & Meter Bridge Calculator"
        steps={[
          "Choose Wheatstone Bridge (enter R₁, R₂, R₃) or Meter Bridge (enter Known R and Null Length l in cm).",
          "Read the exact Unknown Resistance required for zero galvanometer deflection.",
          "Ideal for Class 12 Physics Board practical verification.",
        ]}
        faqs={[
          {
            question: "When is a Wheatstone Bridge balanced?",
            answer:
              "When no current flows through the center galvanometer, i.e., R₁/R₂ = R₃/R₄ (or R₁·R₄ = R₂·R₃).",
          },
          {
            question: "Why is null point kept near 40–60 cm in a Meter Bridge?",
            answer: "Keeping l near 50 cm minimizes percentage end-error in the measurement.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/resistor-ohms-calculator", label: "Resistor & Ohm's Law" },
          { href: "/tools/lab-observation-table", label: "Lab Observation & Slope" },
          { href: "/tools/lab-error-calculator", label: "Lab Error & Sig-Fig Calc" },
        ]}
      />
    </div>
  );
}
