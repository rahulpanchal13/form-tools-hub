"use client";

import { useMemo, useState } from "react";
import { Radio } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function DopplerEffectCalculatorPage() {
  const [sourceFreq, setSourceFreq] = useState("500");
  const [soundSpeed, setSoundSpeed] = useState("343");
  const [observerSpeed, setObserverSpeed] = useState("15");
  const [sourceSpeed, setSourceSpeed] = useState("25");
  const [obsDirection, setObsDirection] = useState<"toward" | "away">("toward");
  const [srcDirection, setSrcDirection] = useState<"toward" | "away">("toward");

  const result = useMemo(() => {
    const f = Math.max(0, parseFloat(sourceFreq) || 0);
    const v = Math.max(1, parseFloat(soundSpeed) || 343);
    const vo = Math.max(0, parseFloat(observerSpeed) || 0);
    const vs = Math.max(0, parseFloat(sourceSpeed) || 0);

    const num = obsDirection === "toward" ? v + vo : Math.max(0, v - vo);
    const den = srcDirection === "toward" ? v - vs : v + vs;

    if (den <= 0) {
      return { fObs: "Sonic Boom (v_s ≥ v)", shift: "N/A" };
    }

    const fObs = f * (num / den);
    const shift = fObs - f;
    return {
      fObs: `${fObs.toFixed(2)} Hz`,
      shift: `${shift >= 0 ? "+" : ""}${shift.toFixed(2)} Hz`,
    };
  }, [sourceFreq, soundSpeed, observerSpeed, sourceSpeed, obsDirection, srcDirection]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Doppler Effect (Sound Frequency Shift) Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate Apparent / Observed Frequency (<span className="font-mono">f&apos; = f · (v ± v₀)/(v ∓ v_s)</span>) for moving source and observer in Physics Waves.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Radio className="h-4 w-4 text-primary" />
            Wave &amp; Motion Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Source Frequency f (Hz)</label>
              <Input type="number" min={0} value={sourceFreq} onChange={(e) => setSourceFreq(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Speed of Sound v (m/s)</label>
              <Input type="number" min={1} value={soundSpeed} onChange={(e) => setSoundSpeed(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Observer Speed v₀ (m/s)</label>
              <Input type="number" min={0} value={observerSpeed} onChange={(e) => setObserverSpeed(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Source Speed v_s (m/s)</label>
              <Input type="number" min={0} value={sourceSpeed} onChange={(e) => setSourceSpeed(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <span className="text-xs font-medium text-muted-foreground">Observer Motion:</span>
              <div className="flex gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant={obsDirection === "toward" ? "default" : "outline"}
                  onClick={() => setObsDirection("toward")}
                >
                  Toward Source (+v₀)
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant={obsDirection === "away" ? "default" : "outline"}
                  onClick={() => setObsDirection("away")}
                >
                  Away from Source (−v₀)
                </Button>
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-medium text-muted-foreground">Source Motion:</span>
              <div className="flex gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant={srcDirection === "toward" ? "default" : "outline"}
                  onClick={() => setSrcDirection("toward")}
                >
                  Toward Observer (−v_s)
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant={srcDirection === "away" ? "default" : "outline"}
                  onClick={() => setSrcDirection("away")}
                >
                  Away from Observer (+v_s)
                </Button>
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Observed Frequency (f&apos;)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.fObs}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Frequency Shift (Δf)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.shift}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="doppler-effect-calculator"
        title="How to Use the Doppler Effect Calculator"
        steps={[
          "Enter the emitted Source Frequency f (Hz) and Speed of Sound v (343 m/s in air at 20°C).",
          "Enter Observer Speed v₀ and Source Speed v_s (use 0 if stationary).",
          "Select whether each is moving Toward or Away to read the Observed Frequency f'.",
        ]}
        faqs={[
          {
            question: "Why does pitch increase when an ambulance approaches?",
            answer:
              "When the source moves toward you, sound wavefronts are compressed, increasing observed frequency f' > f.",
          },
          {
            question: "What happens if source speed equals sound speed (v_s = v)?",
            answer: "A shock wave (Sonic Boom) is formed at Mach 1.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/wave-frequency-calculator", label: "Wave & Photon Energy" },
          { href: "/tools/shm-pendulum-calculator", label: "SHM & Pendulum Calc" },
          { href: "/tools/physics-motion-calculator", label: "Kinematics & Projectile" },
        ]}
      />
    </div>
  );
}
