"use client";

import { useMemo, useState } from "react";
import { Flame } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const R_GAS = 8.31446;

export default function GasWorkCalculatorPage() {
  const [process, setProcess] = useState<"isothermal" | "isobaric">("isothermal");
  const [moles, setMoles] = useState("2");
  const [tempK, setTempK] = useState("300");
  const [pressureKpa, setPressureKpa] = useState("101.325");
  const [v1L, setV1L] = useState("10");
  const [v2L, setV2L] = useState("20");

  const result = useMemo(() => {
    const v1 = Math.max(1e-6, parseFloat(v1L) || 10);
    const v2 = Math.max(1e-6, parseFloat(v2L) || 20);
    if (process === "isothermal") {
      const n = Math.max(0, parseFloat(moles) || 0);
      const t = Math.max(0, parseFloat(tempK) || 0);
      const workJ = n * R_GAS * t * Math.log(v2 / v1);
      return {
        workJ: workJ.toFixed(2),
        workKj: (workJ / 1000).toFixed(4),
      };
    }
    const pPa = Math.max(0, (parseFloat(pressureKpa) || 0) * 1000);
    const dvM3 = (v2 - v1) * 1e-3;
    const workJ = pPa * dvM3;
    return {
      workJ: workJ.toFixed(2),
      workKj: (workJ / 1000).toFixed(4),
    };
  }, [process, moles, tempK, pressureKpa, v1L, v2L]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Thermodynamic Gas Work (<span className="font-mono">Isobaric / Isothermal</span>)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate Work Done by an ideal gas during Isothermal (<span className="font-mono">nRT ln(V₂/V₁)</span>) or Isobaric (<span className="font-mono">PΔV</span>) expansion/compression.
        </p>
      </div>

      <div className="flex gap-2">
        <Button type="button" variant={process === "isothermal" ? "default" : "outline"} onClick={() => setProcess("isothermal")}>
          Isothermal (n, T, V₁, V₂)
        </Button>
        <Button type="button" variant={process === "isobaric" ? "default" : "outline"} onClick={() => setProcess("isobaric")}>
          Isobaric (P, V₁, V₂)
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Flame className="h-4 w-4 text-primary" />
            Process Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-4">
            {process === "isothermal" ? (
              <>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Moles n (mol)</label>
                  <Input type="number" step="any" min={0} value={moles} onChange={(e) => setMoles(e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Temp T (K)</label>
                  <Input type="number" step="any" min={0} value={tempK} onChange={(e) => setTempK(e.target.value)} />
                </div>
              </>
            ) : (
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-medium text-muted-foreground">Constant Pressure P (kPa)</label>
                <Input type="number" step="any" min={0} value={pressureKpa} onChange={(e) => setPressureKpa(e.target.value)} />
              </div>
            )}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Initial V₁ (Liters)</label>
              <Input type="number" step="any" min={0.01} value={v1L} onChange={(e) => setV1L(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Final V₂ (Liters)</label>
              <Input type="number" step="any" min={0.01} value={v2L} onChange={(e) => setV2L(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Work Done (Joules)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.workJ} J</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Work Done (kJ)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.workKj} kJ</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="gas-work-calculator"
        title="How to Calculate Thermodynamic Gas Work"
        steps={[
          "Choose Isothermal or Isobaric process.",
          "Enter Moles & Temperature (or Constant Pressure in kPa) along with V₁ and V₂ in Liters.",
        ]}
        faqs={[
          { question: "What is ΔU in an Isothermal process?", answer: "For an ideal gas, ΔU = 0 at constant temperature, so Q = W." },
        ]}
        relatedLinks={[
          { href: "/tools/ideal-gas-calculator", label: "Ideal Gas Law (PV = nRT)" },
          { href: "/tools/thermodynamics-calculator", label: "Thermodynamics & Carnot" },
        ]}
      />
    </div>
  );
}
