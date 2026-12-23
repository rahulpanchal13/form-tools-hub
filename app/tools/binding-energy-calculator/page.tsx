"use client";

import { useMemo, useState } from "react";
import { Atom } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const MASS_PROTON_H = 1.007825; // 1H atomic mass (u)
const MASS_NEUTRON = 1.008665; // neutron mass (u)
const MEV_PER_U = 931.5;

export default function BindingEnergyCalculatorPage() {
  const [protonsZ, setProtonsZ] = useState("2"); // He-4
  const [massNumberA, setMassNumberA] = useState("4");
  const [atomicMassU, setAtomicMassU] = useState("4.002603");

  const setHelium = () => {
    setProtonsZ("2");
    setMassNumberA("4");
    setAtomicMassU("4.002603");
  };

  const setIron56 = () => {
    setProtonsZ("26");
    setMassNumberA("56");
    setAtomicMassU("55.934937");
  };

  const result = useMemo(() => {
    const z = Math.max(1, parseInt(protonsZ, 10) || 1);
    const a = Math.max(z, parseInt(massNumberA, 10) || z);
    const n = a - z;
    const mActual = Math.max(0, parseFloat(atomicMassU) || 0);

    const expectedMass = z * MASS_PROTON_H + n * MASS_NEUTRON;
    const massDefect = Math.max(0, expectedMass - mActual);
    const totalBeMev = massDefect * MEV_PER_U;
    const bePerNucleon = a > 0 ? totalBeMev / a : 0;

    return {
      neutrons: n,
      expectedMass: expectedMass.toFixed(6),
      massDefect: massDefect.toFixed(6),
      totalBeMev: totalBeMev.toFixed(3),
      bePerNucleon: bePerNucleon.toFixed(3),
    };
  }, [protonsZ, massNumberA, atomicMassU]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Nuclear Mass Defect &amp; Binding Energy (<span className="font-mono">Δmc²</span>) Calc
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate Mass Defect (<span className="font-mono">Δm</span>), Total Binding Energy (MeV), and Binding Energy per Nucleon (<span className="font-mono">BE/A</span>) using <span className="font-mono">1 u = 931.5 MeV</span>.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" onClick={setHelium}>
          Preset: Helium-4 (²He⁴)
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={setIron56}>
          Preset: Iron-56 (²⁶Fe⁵⁶)
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Atom className="h-4 w-4 text-primary" />
            Nucleus Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Atomic Number Z (Protons)</label>
              <Input type="number" min={1} value={protonsZ} onChange={(e) => setProtonsZ(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Mass Number A (Nucleons)</label>
              <Input type="number" min={1} value={massNumberA} onChange={(e) => setMassNumberA(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Measured Atomic Mass (u)</label>
              <Input type="number" step="any" min={0} value={atomicMassU} onChange={(e) => setAtomicMassU(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Mass Defect (Δm)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.massDefect} u</div>
              <div className="text-xs text-muted-foreground">Neutrons N = {result.neutrons}</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Total Binding Energy</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.totalBeMev} MeV</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Binding Energy / Nucleon</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.bePerNucleon} MeV</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="binding-energy-calculator"
        title="How to Calculate Nuclear Binding Energy"
        steps={[
          "Select Helium-4 or Iron-56 preset, or enter Atomic Number Z, Mass Number A, and Measured Atomic Mass (u).",
          "Mass Defect Δm is computed as [Z·m(¹H) + (A−Z)·m_n] − M_actual.",
          "Multiply Δm by 931.5 MeV/u to obtain Total Binding Energy and BE/A.",
        ]}
        faqs={[
          {
            question: "Which nucleus has the highest Binding Energy per Nucleon?",
            answer: "Iron-56 (⁵⁶Fe) and Nickel-62 have the highest BE/A (~8.8 MeV), making them the most stable nuclei.",
          },
          {
            question: "Why is ¹H mass (1.007825 u) used with Atomic Mass?",
            answer: "Using ¹H atomic mass automatically includes the Z electron masses so they cancel cleanly with the neutral atom's mass.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/half-life-calculator", label: "Half-Life & Decay Calc" },
          { href: "/tools/periodic-lookup", label: "Periodic Table Lookup (1–36)" },
          { href: "/tools/bohr-atom-calculator", label: "Bohr Atom & Spectrum" },
        ]}
      />
    </div>
  );
}
