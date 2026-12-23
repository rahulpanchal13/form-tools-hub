"use client";

import { useMemo, useState } from "react";
import { Waves } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const H_PLANCK = 6.62607e-34; // J·s
const EV_TO_JOULES = 1.60218e-19;

export default function WaveFrequencyCalculatorPage() {
  const [wavelengthNm, setWavelengthNm] = useState("550"); // Green light 550 nm
  const [waveSpeed, setWaveSpeed] = useState("299792458"); // Speed of light m/s

  const result = useMemo(() => {
    const lambdaM = Math.max(1e-15, (parseFloat(wavelengthNm) || 550) * 1e-9);
    const v = Math.max(0.01, parseFloat(waveSpeed) || 299792458);
    const freqHz = v / lambdaM;
    const periodS = 1 / freqHz;
    const energyJ = H_PLANCK * freqHz;
    const energyEv = energyJ / EV_TO_JOULES;

    return {
      freqThz: (freqHz / 1e12).toFixed(3),
      freqSci: freqHz.toExponential(3),
      periodSci: periodS.toExponential(3),
      energyJ: energyJ.toExponential(3),
      energyEv: energyEv.toFixed(4),
    };
  }, [wavelengthNm, waveSpeed]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Wave, Frequency &amp; Photon Energy Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Frequency (<span className="font-mono">f = v/λ</span>), Time Period (<span className="font-mono">T = 1/f</span>), and Photon Energy (<span className="font-mono">E = hf</span> in eV &amp; Joules).
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" onClick={() => setWaveSpeed("299792458")}>
          Light in Vacuum (c = 3×10⁸ m/s)
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={() => setWaveSpeed("343")}>
          Sound in Air (343 m/s)
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Waves className="h-4 w-4 text-primary" />
            Wave Parameters
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                Wavelength λ (nanometers, nm)
              </label>
              <Input
                type="number"
                step="any"
                min={0.0001}
                value={wavelengthNm}
                onChange={(e) => setWavelengthNm(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                Wave Speed v (m/s)
              </label>
              <Input
                type="number"
                step="any"
                min={0.01}
                value={waveSpeed}
                onChange={(e) => setWaveSpeed(e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Frequency (f)</div>
              <div className="mt-1 text-lg font-extrabold text-primary">{result.freqSci} Hz</div>
              <div className="text-xs text-muted-foreground">{result.freqThz} THz</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Time Period (T = 1/f)</div>
              <div className="mt-1 text-lg font-extrabold text-foreground">{result.periodSci} s</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Photon Energy (eV)</div>
              <div className="mt-1 text-xl font-extrabold text-primary">{result.energyEv} eV</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Photon Energy (Joules)</div>
              <div className="mt-1 text-lg font-extrabold text-foreground">{result.energyJ} J</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="wave-frequency-calculator"
        title="How to Calculate Wave Frequency & Photon Energy"
        steps={[
          "Select Light in Vacuum (c) or Sound in Air (343 m/s), or type a custom wave speed.",
          "Enter the Wavelength λ in nanometers (e.g. 550 nm for green light, 400–700 nm visible).",
          "Read Frequency (Hz & THz), Time Period (s), and Photon Energy in both eV and Joules.",
        ]}
        faqs={[
          {
            question: "What is the quick JEE/NEET shortcut for photon energy in eV?",
            answer: "E (in eV) ≈ 1240 / λ (in nm). For example, at 620 nm, E ≈ 1240 / 620 = 2.0 eV.",
          },
          {
            question: "How is 1 nanometer related to meters?",
            answer: "1 nm = 10⁻⁹ meters.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/optics-lens-calculator", label: "Optics Lens & Mirror" },
          { href: "/tools/half-life-calculator", label: "Half-Life & Decay Calc" },
          { href: "/tools/unit-converter", label: "Science Unit Converter" },
        ]}
      />
    </div>
  );
}
