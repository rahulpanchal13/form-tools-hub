"use client";

import { useMemo, useState } from "react";
import { Droplets } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function DewPointCalculatorPage() {
  const [tempC, setTempC] = useState("30");
  const [rhPct, setRhPct] = useState("65");

  const result = useMemo(() => {
    const t = parseFloat(tempC) || 0;
    const rh = Math.min(100, Math.max(1, parseFloat(rhPct) || 50));

    // Magnus constants (Alduchov & Eskridge)
    const a = 17.625;
    const b = 243.04;
    const gamma = Math.log(rh / 100) + (a * t) / (b + t);
    const dewPoint = (b * gamma) / (a - gamma);

    const esHpa = 6.1094 * Math.exp((a * t) / (b + t));
    const eaHpa = (rh / 100) * esHpa;

    return {
      dewPoint: dewPoint.toFixed(2),
      esHpa: esHpa.toFixed(2),
      eaHpa: eaHpa.toFixed(2),
    };
  }, [tempC, rhPct]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Dew Point &amp; Vapor Pressure Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Estimate Dew Point Temperature and Saturation/Actual Vapor Pressure using the Magnus-Tetens formula.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Droplets className="h-4 w-4 text-primary" />
            Air Conditions
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Dry-Bulb Temperature (°C)</label>
            <Input type="number" step="0.5" value={tempC} onChange={(e) => setTempC(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Relative Humidity (%)</label>
            <Input type="number" min={1} max={100} value={rhPct} onChange={(e) => setRhPct(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-primary/10 p-4">
          <div className="text-xs text-muted-foreground">Dew Point Temp</div>
          <div className="text-2xl font-extrabold text-primary">{result.dewPoint} °C</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Saturation Pressure (e_s)</div>
          <div className="text-2xl font-extrabold text-foreground">{result.esHpa} hPa</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Actual Vapor Pressure (e_a)</div>
          <div className="text-2xl font-extrabold text-foreground">{result.eaHpa} hPa</div>
        </div>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="dew-point-calculator"
        title="What Dew Point Tells You"
        steps={[
          "Enter ambient Dry-Bulb Temperature (°C) and Relative Humidity (%).",
          "Dew Point is the temperature to which air must cool for condensation to begin.",
        ]}
        faqs={[
          {
            question: "When does Dew Point equal Air Temperature?",
            answer: "At 100% Relative Humidity.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/calorimetry-conduction-calculator", label: "Calorimetry & Conduction Calc" },
          { href: "/tools/ideal-gas-calculator", label: "Ideal Gas Law Calculator" },
        ]}
      />
    </div>
  );
}
