"use client";

import { useMemo, useState } from "react";
import { Sun } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const H_PLANCK = 6.62607e-34;

export default function PhotoelectricCalculatorPage() {
  // Photoelectric
  const [wavelengthNm, setWavelengthNm] = useState("250");
  const [workFuncEv, setWorkFuncEv] = useState("2.14"); // Cesium

  // de Broglie
  const [massKg, setMassKg] = useState("9.109e-31"); // Electron
  const [speedMs, setSpeedMs] = useState("1e6");

  const photoResult = useMemo(() => {
    const lam = Math.max(0.1, parseFloat(wavelengthNm) || 250);
    const phi = Math.max(0.01, parseFloat(workFuncEv) || 2.14);

    const photonEv = 1240 / lam;
    const kMaxEv = photonEv - phi;
    const thresholdNm = 1240 / phi;

    return {
      photonEv: photonEv.toFixed(3),
      kMaxEv: kMaxEv > 0 ? kMaxEv.toFixed(3) : "0 (No Emission)",
      stoppingV: kMaxEv > 0 ? kMaxEv.toFixed(3) : "0",
      thresholdNm: thresholdNm.toFixed(1),
    };
  }, [wavelengthNm, workFuncEv]);

  const deBroglieResult = useMemo(() => {
    const m = Math.max(1e-35, parseFloat(massKg) || 9.109e-31);
    const v = Math.max(1e-9, parseFloat(speedMs) || 1e6);
    const lamM = H_PLANCK / (m * v);
    const lamNm = lamM * 1e9;
    return {
      lamM: lamM.toExponential(3),
      lamNm: lamNm < 0.001 || lamNm > 1000 ? lamNm.toExponential(3) : lamNm.toFixed(4),
    };
  }, [massKg, speedMs]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Photoelectric Effect &amp; de Broglie Wavelength Calc
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Solve Einstein&apos;s Photoelectric Equation (<span className="font-mono">K_max = hc/λ − φ</span>), Stopping Potential (<span className="font-mono">V₀</span>), and de Broglie Wavelength (<span className="font-mono">λ = h/mv</span>).
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Sun className="h-4 w-4 text-primary" />
            1. Einstein Photoelectric Effect
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Incident Wavelength λ (nm)</label>
              <Input type="number" step="any" min={1} value={wavelengthNm} onChange={(e) => setWavelengthNm(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Metal Work Function φ (eV — Cs = 2.14)</label>
              <Input type="number" step="any" min={0.1} value={workFuncEv} onChange={(e) => setWorkFuncEv(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Photon Energy (1240/λ)</div>
              <div className="mt-1 text-xl font-extrabold text-foreground">{photoResult.photonEv} eV</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Max KE (K_max)</div>
              <div className="mt-1 text-xl font-extrabold text-primary">{photoResult.kMaxEv} eV</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Stopping Potential (V₀)</div>
              <div className="mt-1 text-xl font-extrabold text-primary">{photoResult.stoppingV} V</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Threshold λ₀</div>
              <div className="mt-1 text-xl font-extrabold text-foreground">{photoResult.thresholdNm} nm</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">2. de Broglie Matter Wave Wavelength (λ = h / mv)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Particle Mass m (kg)</label>
              <Input value={massKg} onChange={(e) => setMassKg(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Particle Speed v (m/s)</label>
              <Input value={speedMs} onChange={(e) => setSpeedMs(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">de Broglie Wavelength (nm)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{deBroglieResult.lamNm} nm</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Wavelength (meters)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{deBroglieResult.lamM} m</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="photoelectric-calculator"
        title="How to Use the Photoelectric & de Broglie Calculator"
        steps={[
          "Enter Incident Wavelength λ (nm) and Metal Work Function φ (eV) to find K_max, Stopping Potential V₀, and Threshold Wavelength λ₀.",
          "Enter Particle Mass (kg) and Speed (m/s) to compute de Broglie Wavelength λ = h/(mv).",
          "Uses hc ≈ 1240 eV·nm for fast exam-style verification.",
        ]}
        faqs={[
          {
            question: "When does photoelectric emission occur?",
            answer:
              "Photoelectric emission occurs only when the incident photon energy E exceeds the metal's work function φ (i.e. λ < λ₀).",
          },
          {
            question: "How is Stopping Potential V₀ related to K_max?",
            answer: "K_max (in eV) numerically equals Stopping Potential V₀ (in Volts).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/bohr-atom-calculator", label: "Bohr Atom & Spectrum" },
          { href: "/tools/wave-frequency-calculator", label: "Wave & Photon Energy" },
          { href: "/tools/half-life-calculator", label: "Half-Life & Decay Calc" },
        ]}
      />
    </div>
  );
}
