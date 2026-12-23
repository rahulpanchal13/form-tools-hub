"use client";

import { useMemo, useState } from "react";
import { Sparkles } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function RydbergSpectrumCalculatorPage() {
  const [n1, setN1] = useState("2");
  const [n2, setN2] = useState("3");
  const [zVal, setZVal] = useState("1");

  const result = useMemo(() => {
    const low = Math.max(1, parseInt(n1, 10) || 1);
    const high = Math.max(low + 1, parseInt(n2, 10) || low + 1);
    const z = Math.max(1, parseInt(zVal, 10) || 1);

    const R = 1.0967758e7; // m^-1
    const invLambda = R * z * z * (1 / (low * low) - 1 / (high * high));
    const lambdaNm = (1 / invLambda) * 1e9;
    const energyEv = 13.6 * z * z * (1 / (low * low) - 1 / (high * high));

    const series =
      low === 1
        ? "Lyman (UV)"
        : low === 2
        ? "Balmer (Visible)"
        : low === 3
        ? "Paschen (IR)"
        : low === 4
        ? "Brackett (IR)"
        : "Pfund / Far-IR";

    return {
      low,
      high,
      series,
      lambdaNm: lambdaNm.toFixed(2),
      energyEv: energyEv.toFixed(3),
      wavenumber: Math.round(invLambda).toLocaleString(),
    };
  }, [n1, n2, zVal]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Hydrogen Spectrum (Rydberg Wavelength) Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute spectral wavelength (<span className="font-mono">λ</span>), wavenumber, and transition energy (<span className="font-mono">ΔE</span>) for Hydrogen-like species.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Sparkles className="h-4 w-4 text-primary" />
              Orbit Levels &amp; Atomic Number
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Lower n₁</label>
              <Input type="number" min={1} value={n1} onChange={(e) => setN1(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Upper n₂</label>
              <Input type="number" min={2} value={n2} onChange={(e) => setN2(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Atomic No. Z</label>
              <Input type="number" min={1} value={zVal} onChange={(e) => setZVal(e.target.value)} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              {result.series} ({result.high} → {result.low})
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-border bg-primary/10 p-3">
              <div className="text-xs text-muted-foreground">Wavelength (λ)</div>
              <div className="text-xl font-extrabold text-primary">{result.lambdaNm} nm</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-3">
              <div className="text-xs text-muted-foreground">Photon Energy (ΔE)</div>
              <div className="text-xl font-extrabold text-foreground">{result.energyEv} eV</div>
            </div>
            <div className="col-span-2 rounded-lg border border-border bg-muted/30 p-3 text-sm">
              Wavenumber (1/λ): <span className="font-mono font-bold">{result.wavenumber} m⁻¹</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="rydberg-spectrum-calculator"
        title="How to Use the Rydberg Formula"
        steps={[
          "Enter lower shell n₁, upper shell n₂ (n₂ > n₁), and atomic number Z (1 for Hydrogen, 2 for He⁺).",
          "Inspect the spectral series, wavelength in nanometers, and photon energy in eV.",
        ]}
        faqs={[
          {
            question: "Which Hydrogen series lies in the visible spectrum?",
            answer: "The Balmer series (transitions ending at n₁ = 2).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/bohr-atom-calculator", label: "Bohr Model Radius & Energy" },
          { href: "/tools/photoelectric-calculator", label: "Photoelectric Effect Calculator" },
        ]}
      />
    </div>
  );
}
