"use client";

import { useMemo, useState } from "react";
import { Orbit } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const RYDBERG_M_INV = 1.097373e7;

export default function BohrAtomCalculatorPage() {
  const [atomicZ, setAtomicZ] = useState("1");
  const [orbitN, setOrbitN] = useState("2");
  const [nUpper, setNUpper] = useState("3");
  const [nLower, setNLower] = useState("2");

  const orbitResult = useMemo(() => {
    const z = Math.max(1, parseInt(atomicZ, 10) || 1);
    const n = Math.max(1, parseInt(orbitN, 10) || 1);
    const energyEv = (-13.6 * z * z) / (n * n);
    const radiusAng = (0.529 * n * n) / z;
    const velocity = (2.18e6 * z) / n;
    return {
      energyEv: energyEv.toFixed(3),
      radiusAng: radiusAng.toFixed(4),
      velocity: velocity.toExponential(3),
    };
  }, [atomicZ, orbitN]);

  const spectrumResult = useMemo(() => {
    const z = Math.max(1, parseInt(atomicZ, 10) || 1);
    const n2 = Math.max(2, parseInt(nUpper, 10) || 3);
    const n1 = Math.max(1, parseInt(nLower, 10) || 2);
    if (n2 <= n1) return null;

    const invLambda = RYDBERG_M_INV * z * z * (1 / (n1 * n1) - 1 / (n2 * n2));
    const lambdaNm = (1 / invLambda) * 1e9;
    const series =
      n1 === 1
        ? "Lyman (UV)"
        : n1 === 2
        ? "Balmer (Visible)"
        : n1 === 3
        ? "Paschen (IR)"
        : n1 === 4
        ? "Brackett (IR)"
        : "Pfund (IR)";

    return {
      lambdaNm: lambdaNm.toFixed(2),
      deltaEEv: (1240 / lambdaNm).toFixed(3),
      series,
    };
  }, [atomicZ, nUpper, nLower]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Bohr Atom &amp; Hydrogen Spectrum Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate Bohr Orbit Energy (<span className="font-mono">Eₙ = −13.6 Z²/n² eV</span>), Radius (<span className="font-mono">0.529 n²/Z Å</span>), and Rydberg Spectral Line Wavelengths.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Orbit className="h-4 w-4 text-primary" />
            1. Orbit Properties (Hydrogen-like Species)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                Atomic Number Z (1 = H, 2 = He⁺, 3 = Li²⁺)
              </label>
              <Input type="number" min={1} value={atomicZ} onChange={(e) => setAtomicZ(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Orbit Number (n)</label>
              <Input type="number" min={1} value={orbitN} onChange={(e) => setOrbitN(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Orbit Energy (Eₙ)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{orbitResult.energyEv} eV</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Orbit Radius (rₙ)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{orbitResult.radiusAng} Å</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Electron Speed (vₙ)</div>
              <div className="mt-1 text-xl font-extrabold text-foreground">{orbitResult.velocity} m/s</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">2. Spectral Transition Wavelength (n₂ → n₁)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Upper Level (n₂)</label>
              <Input type="number" min={2} value={nUpper} onChange={(e) => setNUpper(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Lower Level (n₁)</label>
              <Input type="number" min={1} value={nLower} onChange={(e) => setNLower(e.target.value)} />
            </div>
          </div>

          {spectrumResult ? (
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-border bg-primary/10 p-4">
                <div className="text-xs text-muted-foreground">Wavelength (λ)</div>
                <div className="mt-1 text-2xl font-extrabold text-primary">{spectrumResult.lambdaNm} nm</div>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <div className="text-xs text-muted-foreground">Photon Energy (ΔE)</div>
                <div className="mt-1 text-2xl font-extrabold text-foreground">{spectrumResult.deltaEEv} eV</div>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <div className="text-xs text-muted-foreground">Spectral Series</div>
                <div className="mt-1 text-xl font-extrabold text-foreground">{spectrumResult.series}</div>
              </div>
            </div>
          ) : (
            <p className="text-xs text-destructive">Ensure Upper Level n₂ is greater than Lower Level n₁.</p>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="bohr-atom-calculator"
        title="How to Use the Bohr Atom & Spectrum Calculator"
        steps={[
          "Enter Atomic Number Z (1 for Hydrogen, 2 for He⁺, 3 for Li²⁺) and Orbit n.",
          "Read Orbit Energy (eV), Radius (Å), and Electron Speed (m/s).",
          "Enter Upper Level n₂ and Lower Level n₁ to find the emitted photon wavelength and spectral series.",
        ]}
        faqs={[
          {
            question: "Which spectral series falls in the visible region for Hydrogen?",
            answer: "The Balmer series (transitions ending at n₁ = 2) lies in the visible spectrum.",
          },
          {
            question: "Does Bohr's formula apply to multi-electron neutral atoms?",
            answer:
              "No, it strictly applies to single-electron hydrogen-like species (H, He⁺, Li²⁺, Be³⁺).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/wave-frequency-calculator", label: "Wave & Photon Energy" },
          { href: "/tools/periodic-lookup", label: "Periodic Table Lookup (1–36)" },
          { href: "/tools/half-life-calculator", label: "Half-Life & Decay Calc" },
        ]}
      />
    </div>
  );
}
