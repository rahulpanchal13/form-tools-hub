"use client";

import { useMemo, useState } from "react";
import { Waves } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function InterferenceDiffractionPage() {
  const [wavelengthNm, setWavelengthNm] = useState("600");
  const [screenDistM, setScreenDistM] = useState("1.5");
  const [slitSepMm, setSlitSepMm] = useState("0.5");
  const [gratingLinesPerMm, setGratingLinesPerMm] = useState("500");
  const [orderN, setOrderN] = useState("1");

  const result = useMemo(() => {
    const lamM = Math.max(1e-12, (parseFloat(wavelengthNm) || 600) * 1e-9);
    const D = Math.max(0, parseFloat(screenDistM) || 1.5);
    const dM = Math.max(1e-9, (parseFloat(slitSepMm) || 0.5) * 1e-3);

    const fringeWidthMm = ((lamM * D) / dM) * 1000;
    const angularWidthDeg = ((lamM / dM) * 180) / Math.PI;

    const lines = Math.max(1, parseFloat(gratingLinesPerMm) || 500);
    const gratingD = 1e-3 / lines;
    const n = Math.max(1, parseInt(orderN, 10) || 1);
    const sinTheta = (n * lamM) / gratingD;
    const gratingAngle =
      sinTheta <= 1 ? `${((Math.asin(sinTheta) * 180) / Math.PI).toFixed(2)}°` : "Not Possible (sinθ > 1)";

    return {
      fringeWidthMm: fringeWidthMm.toFixed(3),
      angularWidthDeg: angularWidthDeg.toFixed(4),
      gratingAngle,
    };
  }, [wavelengthNm, screenDistM, slitSepMm, gratingLinesPerMm, orderN]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Wave Optics (YDSE &amp; Diffraction Grating) Calc
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Solve Young&apos;s Double Slit Fringe Width (<span className="font-mono">β = λD/d</span>) and Diffraction Grating Maxima (<span className="font-mono">d sinθ = nλ</span>).
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Waves className="h-4 w-4 text-primary" />
            Optics Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3 md:grid-cols-5">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Wavelength λ (nm)</label>
              <Input type="number" min={1} value={wavelengthNm} onChange={(e) => setWavelengthNm(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Screen Dist D (m)</label>
              <Input type="number" step="any" min={0} value={screenDistM} onChange={(e) => setScreenDistM(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Slit Sep d (mm)</label>
              <Input type="number" step="any" min={0.001} value={slitSepMm} onChange={(e) => setSlitSepMm(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Grating Lines/mm</label>
              <Input type="number" min={1} value={gratingLinesPerMm} onChange={(e) => setGratingLinesPerMm(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Order (n)</label>
              <Input type="number" min={1} value={orderN} onChange={(e) => setOrderN(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">YDSE Fringe Width (β)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.fringeWidthMm} mm</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Angular Width (λ/d)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.angularWidthDeg}°</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Grating Angle (θ)</div>
              <div className="mt-1 text-xl font-extrabold text-primary">{result.gratingAngle}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="interference-diffraction-calculator"
        title="How to Use the Wave Optics Calculator"
        steps={[
          "Enter Wavelength λ (nm), Screen Distance D (m), and Slit Separation d (mm) for YDSE.",
          "Enter Grating Lines per mm and Diffraction Order n for Grating Angle θ.",
          "Read Fringe Width β, Angular Width, and Diffraction Angle instantly.",
        ]}
        faqs={[
          {
            question: "How does Fringe Width change if the apparatus is dipped in water?",
            answer: "Wavelength decreases by refractive index n (λ' = λ/n), so Fringe Width β also decreases.",
          },
          {
            question: "What is the unit of β?",
            answer: "Millimeters (mm) is standard for lab measurements.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/optics-lens-calculator", label: "Optics Lens & Mirror" },
          { href: "/tools/snells-law-calculator", label: "Snell's Law & TIR Calc" },
          { href: "/tools/wave-frequency-calculator", label: "Wave & Photon Energy" },
        ]}
      />
    </div>
  );
}
