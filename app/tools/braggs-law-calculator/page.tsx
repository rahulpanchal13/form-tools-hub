"use client";

import { useMemo, useState } from "react";
import { Sparkles } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function BraggsLawCalculatorPage() {
  const [dAngstrom, setDAngstrom] = useState("2.82"); // NaCl (200)
  const [lambdaAngstrom, setLambdaAngstrom] = useState("1.54"); // Cu K-alpha
  const [orderN, setOrderN] = useState("1");

  const res = useMemo(() => {
    const d = Math.max(0.001, parseFloat(dAngstrom) || 1);
    const lam = Math.max(0.001, parseFloat(lambdaAngstrom) || 1);
    const n = Math.max(1, parseInt(orderN, 10) || 1);

    const sinTheta = (n * lam) / (2 * d);
    const possible = sinTheta <= 1;
    const thetaDeg = possible ? (Math.asin(sinTheta) * 180) / Math.PI : NaN;
    const twoThetaDeg = possible ? 2 * thetaDeg : NaN;
    const nMax = Math.floor((2 * d) / lam);

    return {
      possible,
      sinTheta: sinTheta.toFixed(4),
      thetaDeg: possible ? thetaDeg.toFixed(2) : "Not Possible (sinθ > 1)",
      twoThetaDeg: possible ? twoThetaDeg.toFixed(2) : "—",
      nMax,
    };
  }, [dAngstrom, lambdaAngstrom, orderN]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Bragg&apos;s Law (2d sinθ = nλ) Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate X-ray diffraction angle (<span className="font-mono">θ</span> &amp; <span className="font-mono">2θ</span>) and maximum order <span className="font-mono">n_max</span>.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Sparkles className="h-4 w-4 text-primary" />
            Crystal &amp; Wavelength Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-3">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Interplanar Spacing d (Å)</label>
            <Input type="number" step="0.01" min={0.01} value={dAngstrom} onChange={(e) => setDAngstrom(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Wavelength λ (Å)</label>
            <Input type="number" step="0.01" min={0.01} value={lambdaAngstrom} onChange={(e) => setLambdaAngstrom(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Diffraction Order (n)</label>
            <Input type="number" min={1} value={orderN} onChange={(e) => setOrderN(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-primary/10 p-4">
          <div className="text-xs text-muted-foreground">Bragg Angle (θ)</div>
          <div className="text-2xl font-extrabold text-primary">
            {res.possible ? `${res.thetaDeg}°` : res.thetaDeg}
          </div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Scattering Angle (2θ)</div>
          <div className="text-2xl font-extrabold text-foreground">
            {res.possible ? `${res.twoThetaDeg}°` : "—"}
          </div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Max Order (n_max = ⌊2d/λ⌋)</div>
          <div className="text-2xl font-extrabold text-foreground">{res.nMax}</div>
        </div>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="braggs-law-calculator"
        title="How Bragg's Law Explains X-Ray Diffraction"
        steps={[
          "Enter crystal lattice spacing d and X-ray wavelength λ in Angstroms (Å).",
          "Constructive interference occurs when 2d sinθ = nλ, requiring nλ ≤ 2d.",
        ]}
        faqs={[
          {
            question: "Why must λ be ≤ 2d for diffraction?",
            answer: "Because sinθ cannot exceed 1, so nλ / (2d) ≤ 1.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/interference-diffraction-calculator", label: "YDSE & Diffraction Calculator" },
          { href: "/tools/rydberg-spectrum-calculator", label: "Hydrogen Spectrum (Rydberg)" },
        ]}
      />
    </div>
  );
}
