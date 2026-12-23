"use client";

import { useMemo, useState } from "react";
import { Timer } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type Mode = "pendulum" | "spring";

export default function ShmPendulumCalculatorPage() {
  const [mode, setMode] = useState<Mode>("pendulum");
  const [lengthM, setLengthM] = useState("1.0");
  const [gravity, setGravity] = useState("9.81");
  const [massKg, setMassKg] = useState("0.5");
  const [springK, setSpringK] = useState("50");
  const [amplitudeM, setAmplitudeM] = useState("0.1");

  const result = useMemo(() => {
    const amp = Math.max(0, parseFloat(amplitudeM) || 0);
    let period = 0;

    if (mode === "pendulum") {
      const l = Math.max(0.0001, parseFloat(lengthM) || 1);
      const g = Math.max(0.01, parseFloat(gravity) || 9.81);
      period = 2 * Math.PI * Math.sqrt(l / g);
    } else {
      const m = Math.max(0.0001, parseFloat(massKg) || 0.5);
      const k = Math.max(0.0001, parseFloat(springK) || 50);
      period = 2 * Math.PI * Math.sqrt(m / k);
    }

    const freq = period > 0 ? 1 / period : 0;
    const omega = 2 * Math.PI * freq;
    const vMax = amp * omega;
    const aMax = amp * omega * omega;

    return {
      period: period.toFixed(4),
      freq: freq.toFixed(4),
      omega: omega.toFixed(3),
      vMax: vMax.toFixed(4),
      aMax: aMax.toFixed(3),
    };
  }, [mode, lengthM, gravity, massKg, springK, amplitudeM]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          SHM, Pendulum &amp; Spring-Mass Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate Time Period (<span className="font-mono">T</span>), Frequency (<span className="font-mono">f</span>), Angular Frequency (<span className="font-mono">ω</span>), Max Velocity (<span className="font-mono">Aω</span>), and Max Acceleration (<span className="font-mono">Aω²</span>).
        </p>
      </div>

      <div className="flex gap-2">
        <Button type="button" variant={mode === "pendulum" ? "default" : "outline"} onClick={() => setMode("pendulum")}>
          Simple Pendulum (L, g)
        </Button>
        <Button type="button" variant={mode === "spring" ? "default" : "outline"} onClick={() => setMode("spring")}>
          Spring-Mass System (m, k)
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Timer className="h-4 w-4 text-primary" />
            Oscillation Parameters
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            {mode === "pendulum" ? (
              <>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">String Length L (m)</label>
                  <Input type="number" step="any" min={0.001} value={lengthM} onChange={(e) => setLengthM(e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Gravity g (m/s²)</label>
                  <Input type="number" step="any" min={0.01} value={gravity} onChange={(e) => setGravity(e.target.value)} />
                </div>
              </>
            ) : (
              <>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Mass m (kg)</label>
                  <Input type="number" step="any" min={0.001} value={massKg} onChange={(e) => setMassKg(e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Spring Constant k (N/m)</label>
                  <Input type="number" step="any" min={0.001} value={springK} onChange={(e) => setSpringK(e.target.value)} />
                </div>
              </>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Amplitude A (m)</label>
              <Input type="number" step="any" min={0} value={amplitudeM} onChange={(e) => setAmplitudeM(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Time Period (T)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.period} s</div>
              <div className="text-xs text-muted-foreground">Frequency f = {result.freq} Hz</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Max Velocity (v_max = Aω)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.vMax} m/s</div>
              <div className="text-xs text-muted-foreground">ω = {result.omega} rad/s</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Max Acceleration (a_max = Aω²)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.aMax} m/s²</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="shm-pendulum-calculator"
        title="How to Use the SHM & Pendulum Calculator"
        steps={[
          "Select Simple Pendulum (T = 2π√(L/g)) or Spring-Mass System (T = 2π√(m/k)).",
          "Enter Length/Gravity or Mass/Spring Constant along with Amplitude A (meters).",
          "Read Time Period, Frequency, Angular Frequency ω, v_max, and a_max immediately.",
        ]}
        faqs={[
          {
            question: "What is a Seconds Pendulum?",
            answer:
              "A Seconds Pendulum has a Time Period of exactly 2 seconds (length ≈ 0.994 m at g = 9.81 m/s²).",
          },
          {
            question: "Does pendulum time period depend on bob mass?",
            answer: "No, for small oscillations, T depends only on length L and gravity g.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/physics-motion-calculator", label: "Kinematics & Projectile" },
          { href: "/tools/wave-frequency-calculator", label: "Wave & Photon Energy" },
          { href: "/tools/lab-error-calculator", label: "Lab Error & Sig-Fig Calc" },
        ]}
      />
    </div>
  );
}
