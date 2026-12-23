"use client";

import { useMemo, useState } from "react";
import { Sparkles } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function ComptonScatteringCalculatorPage() {
  const [lambda0Pm, setLambda0Pm] = useState("71"); // Mo K-alpha ~ 71 pm
  const [angleDeg, setAngleDeg] = useState("90");

  const res = useMemo(() => {
    const l0 = Math.max(0.01, parseFloat(lambda0Pm) || 71);
    const thetaRad = ((parseFloat(angleDeg) || 0) * Math.PI) / 180;
    const comptonLambdaPm = 2.4263; // h/(m_e c) in pm

    const deltaLam = comptonLambdaPm * (1 - Math.cos(thetaRad));
    const lamPrime = l0 + deltaLam;
    const e0Kev = 1239.84 / l0; // hc / lambda(pm) in keV
    const ePrimeKev = 1239.84 / lamPrime;
    const recoilKev = Math.max(0, e0Kev - ePrimeKev);

    return {
      deltaLam: deltaLam.toFixed(4),
      lamPrime: lamPrime.toFixed(4),
      recoilKev: recoilKev.toFixed(3),
    };
  }, [lambda0Pm, angleDeg]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Compton Scattering Wavelength Shift (Δλ) Calc
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute <span className="font-mono">Δλ = 2.4263(1 − cosθ) pm</span>, scattered wavelength <span className="font-mono">λ&apos;</span>, and recoil electron energy.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Sparkles className="h-4 w-4 text-primary" />
            Incident Photon &amp; Angle
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Incident Wavelength λ₀ (pm)</label>
            <Input type="number" min={0.1} step="1" value={lambda0Pm} onChange={(e) => setLambda0Pm(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Scattering Angle θ (°)</label>
            <Input type="number" min={0} max={180} value={angleDeg} onChange={(e) => setAngleDeg(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-primary/10 p-4">
          <div className="text-xs text-muted-foreground">Wavelength Shift (Δλ)</div>
          <div className="text-2xl font-extrabold text-primary">{res.deltaLam} pm</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Scattered λ&apos;</div>
          <div className="text-2xl font-extrabold text-foreground">{res.lamPrime} pm</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Recoil Electron KE</div>
          <div className="text-2xl font-extrabold text-foreground">{res.recoilKev} keV</div>
        </div>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="compton-scattering-calculator"
        title="How Compton Scattering Shift Is Calculated"
        steps={[
          "Enter incident X-ray/gamma wavelength λ₀ in picometers (1 Å = 100 pm) and angle θ.",
          "Compton wavelength of an electron is h/(m_e c) ≈ 2.4263 pm.",
        ]}
        faqs={[
          {
            question: "At what angle is Δλ maximum?",
            answer: "At θ = 180° (backscattering), Δλ = 2 · λ_c ≈ 4.8526 pm.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/photoelectric-calculator", label: "Photoelectric Effect Calculator" },
          { href: "/tools/braggs-law-calculator", label: "Bragg's Law Diffraction Calc" },
        ]}
      />
    </div>
  );
}
