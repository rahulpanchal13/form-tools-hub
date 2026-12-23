"use client";

import { useMemo, useState } from "react";
import { Flame } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const WIEN_B = 2.89777e-3; // m·K
const SIGMA = 5.67037e-8; // W/(m²·K⁴)

export default function BlackbodyRadiationCalculatorPage() {
  const [tempK, setTempK] = useState("5800"); // Sun surface
  const [areaM2, setAreaM2] = useState("1.0");
  const [emissivity, setEmissivity] = useState("1.0");

  const result = useMemo(() => {
    const t = Math.max(0.01, parseFloat(tempK) || 300);
    const a = Math.max(0, parseFloat(areaM2) || 1);
    const e = Math.min(1, Math.max(0, parseFloat(emissivity) || 1));

    const lambdaPeakNm = (WIEN_B / t) * 1e9;
    const powerW = e * SIGMA * a * Math.pow(t, 4);

    return {
      lambdaPeakNm: lambdaPeakNm < 10000 ? lambdaPeakNm.toFixed(1) : lambdaPeakNm.toExponential(3),
      powerW: powerW >= 10000 || powerW < 0.01 ? powerW.toExponential(3) : powerW.toFixed(2),
    };
  }, [tempK, areaM2, emissivity]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Blackbody Radiation (Stefan &amp; Wien&apos;s Law) Calc
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate Wien&apos;s Peak Wavelength (<span className="font-mono">λ_m·T = 2.898×10⁻³ m·K</span>) and Stefan-Boltzmann Radiated Power (<span className="font-mono">P = eσAT⁴</span>).
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Flame className="h-4 w-4 text-primary" />
            Radiation Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Temperature T (Kelvin)</label>
              <Input type="number" step="any" min={1} value={tempK} onChange={(e) => setTempK(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Surface Area A (m²)</label>
              <Input type="number" step="any" min={0} value={areaM2} onChange={(e) => setAreaM2(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Emissivity e (0 to 1)</label>
              <Input type="number" step="0.05" min={0} max={1} value={emissivity} onChange={(e) => setEmissivity(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Peak Wavelength (λ_m)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.lambdaPeakNm} nm</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Radiated Power (P = eσAT⁴)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.powerW} W</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="blackbody-radiation-calculator"
        title="How to Use the Stefan & Wien's Law Calculator"
        steps={[
          "Enter Absolute Temperature T in Kelvin (K = °C + 273.15).",
          "Enter Surface Area A (m²) and Emissivity e (1 for ideal blackbody).",
          "Read Peak Emission Wavelength (nm) and Total Radiated Power (Watts).",
        ]}
        faqs={[
          {
            question: "What is Stefan-Boltzmann constant σ?",
            answer: "σ ≈ 5.67037 × 10⁻⁸ W/(m²·K⁴).",
          },
          {
            question: "What happens to λ_m as temperature increases?",
            answer: "By Wien's Law (λ_m ∝ 1/T), hotter objects emit peak radiation at shorter wavelengths (bluer).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/thermodynamics-calculator", label: "Thermodynamics & Carnot" },
          { href: "/tools/wave-frequency-calculator", label: "Wave & Photon Energy" },
          { href: "/tools/photoelectric-calculator", label: "Photoelectric & de Broglie" },
        ]}
      />
    </div>
  );
}
