"use client";

import { useMemo, useState } from "react";
import { Activity } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function AcCircuitCalculatorPage() {
  const [resistance, setResistance] = useState("100"); // Ohms
  const [inductanceMh, setInductanceMh] = useState("50"); // mH
  const [capacitanceUf, setCapacitanceUf] = useState("20"); // µF
  const [freqHz, setFreqHz] = useState("50"); // Hz
  const [vRms, setVRms] = useState("230"); // Volts

  const result = useMemo(() => {
    const r = Math.max(0, parseFloat(resistance) || 0);
    const l = Math.max(1e-9, (parseFloat(inductanceMh) || 0) * 1e-3);
    const c = Math.max(1e-12, (parseFloat(capacitanceUf) || 0) * 1e-6);
    const f = Math.max(0.01, parseFloat(freqHz) || 50);
    const v = Math.max(0, parseFloat(vRms) || 0);

    const omega = 2 * Math.PI * f;
    const xl = omega * l;
    const xc = 1 / (omega * c);
    const netX = xl - xc;
    const z = Math.sqrt(r * r + netX * netX);
    const powerFactor = z > 0 ? r / z : 1;
    const f0 = 1 / (2 * Math.PI * Math.sqrt(l * c));
    const iRms = z > 0 ? v / z : 0;
    const vPeak = v * Math.SQRT2;

    return {
      xl: xl.toFixed(2),
      xc: xc.toFixed(2),
      z: z.toFixed(2),
      powerFactor: powerFactor.toFixed(3),
      f0: f0.toFixed(2),
      iRms: iRms.toFixed(3),
      vPeak: vPeak.toFixed(1),
    };
  }, [resistance, inductanceMh, capacitanceUf, freqHz, vRms]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          AC Circuit, RLC Impedance &amp; Resonance Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Solve Series RLC Alternating Current problems: <span className="font-mono">XL</span>, <span className="font-mono">XC</span>, Impedance <span className="font-mono">Z</span>, Resonant Frequency <span className="font-mono">f₀</span>, Power Factor <span className="font-mono">cosφ</span>, and RMS Current.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Activity className="h-4 w-4 text-primary" />
            Series RLC Parameters
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3 md:grid-cols-5">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Resistance R (Ω)</label>
              <Input type="number" min={0} value={resistance} onChange={(e) => setResistance(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Inductance L (mH)</label>
              <Input type="number" min={0.001} value={inductanceMh} onChange={(e) => setInductanceMh(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Capacitance C (µF)</label>
              <Input type="number" min={0.001} value={capacitanceUf} onChange={(e) => setCapacitanceUf(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Frequency f (Hz)</label>
              <Input type="number" min={0.01} value={freqHz} onChange={(e) => setFreqHz(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Supply V_rms (V)</label>
              <Input type="number" min={0} value={vRms} onChange={(e) => setVRms(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Total Impedance (Z)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.z} Ω</div>
              <div className="text-xs text-muted-foreground">
                XL = {result.xl} Ω | XC = {result.xc} Ω
              </div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Resonant Frequency (f₀)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.f0} Hz</div>
              <div className="text-xs text-muted-foreground">Power Factor cosφ = {result.powerFactor}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">RMS Current (I_rms = V/Z)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.iRms} A</div>
              <div className="text-xs text-muted-foreground">Peak Voltage V₀ = {result.vPeak} V</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="ac-circuit-calculator"
        title="How to Solve Series RLC AC Circuits"
        steps={[
          "Enter Resistance R (Ω), Inductance L (mH), and Capacitance C (µF).",
          "Enter AC Frequency f (e.g. 50 Hz in India) and RMS Supply Voltage (230 V).",
          "Read XL, XC, Impedance Z, Resonant Frequency f₀, Power Factor, and RMS Current.",
        ]}
        faqs={[
          {
            question: "What happens at Resonance (f = f₀)?",
            answer:
              "At resonance, XL equals XC, so Impedance Z is minimum (Z = R), Power Factor cosφ = 1, and circuit current is maximum.",
          },
          {
            question: "How is Peak Voltage related to RMS Voltage?",
            answer: "V_peak = V_rms × √2 ≈ 1.414 × V_rms.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/resistor-ohms-calculator", label: "Resistor & Ohm's Law" },
          { href: "/tools/capacitor-coulomb-calculator", label: "Capacitor & Coulomb's Law" },
          { href: "/tools/wave-frequency-calculator", label: "Wave & Photon Energy" },
        ]}
      />
    </div>
  );
}
