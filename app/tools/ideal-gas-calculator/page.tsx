"use client";

import { useMemo, useState } from "react";
import { Gauge } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type SolveFor = "P" | "V" | "n" | "T";

const R_ATM_L = 0.082057; // L·atm / (mol·K)

export default function IdealGasCalculatorPage() {
  const [solveFor, setSolveFor] = useState<SolveFor>("P");
  const [pressure, setPressure] = useState("1");
  const [volume, setVolume] = useState("22.4");
  const [moles, setMoles] = useState("1");
  const [tempK, setTempK] = useState("273.15");

  const result = useMemo(() => {
    const P = parseFloat(pressure) || 0;
    const V = parseFloat(volume) || 0;
    const n = parseFloat(moles) || 0;
    const T = parseFloat(tempK) || 0;

    if (solveFor === "P") {
      if (V <= 0) return null;
      const ans = (n * R_ATM_L * T) / V;
      return {
        label: "Pressure (P)",
        primary: `${ans.toFixed(4)} atm`,
        secondary: `${(ans * 101.325).toFixed(2)} kPa | ${(ans * 760).toFixed(1)} mmHg`,
      };
    }
    if (solveFor === "V") {
      if (P <= 0) return null;
      const ans = (n * R_ATM_L * T) / P;
      return {
        label: "Volume (V)",
        primary: `${ans.toFixed(4)} L`,
        secondary: `${(ans * 1000).toFixed(1)} mL`,
      };
    }
    if (solveFor === "n") {
      if (T <= 0) return null;
      const ans = (P * V) / (R_ATM_L * T);
      return {
        label: "Moles (n)",
        primary: `${ans.toFixed(4)} mol`,
        secondary: `≈ ${(ans * 6.022e23).toExponential(3)} molecules`,
      };
    }
    if (n <= 0) return null;
    const ans = (P * V) / (n * R_ATM_L);
    return {
      label: "Temperature (T)",
      primary: `${ans.toFixed(2)} K`,
      secondary: `${(ans - 273.15).toFixed(2)} °C`,
    };
  }, [solveFor, pressure, volume, moles, tempK]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Ideal Gas Law (<span className="font-mono">PV = nRT</span>) Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Solve for Pressure (atm / kPa / mmHg), Volume (L / mL), Moles (n), or Temperature (K / °C) using <span className="font-mono">R = 0.082057 L·atm/(mol·K)</span>.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ["P", "Solve for Pressure (P)"],
            ["V", "Solve for Volume (V)"],
            ["n", "Solve for Moles (n)"],
            ["T", "Solve for Temperature (T)"],
          ] as [SolveFor, string][]
        ).map(([key, label]) => (
          <Button
            key={key}
            type="button"
            variant={solveFor === key ? "default" : "outline"}
            onClick={() => setSolveFor(key)}
          >
            {label}
          </Button>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Gauge className="h-4 w-4 text-primary" />
            Gas Law Parameters
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                Pressure P (atm)
              </label>
              <Input
                type="number"
                step="any"
                disabled={solveFor === "P"}
                value={pressure}
                onChange={(e) => setPressure(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                Volume V (Liters)
              </label>
              <Input
                type="number"
                step="any"
                disabled={solveFor === "V"}
                value={volume}
                onChange={(e) => setVolume(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                Moles n (mol)
              </label>
              <Input
                type="number"
                step="any"
                disabled={solveFor === "n"}
                value={moles}
                onChange={(e) => setMoles(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                Temperature T (Kelvin)
              </label>
              <Input
                type="number"
                step="any"
                disabled={solveFor === "T"}
                value={tempK}
                onChange={(e) => setTempK(e.target.value)}
              />
            </div>
          </div>

          {result && (
            <div className="rounded-xl border border-border bg-primary/10 p-5 text-center">
              <div className="text-xs font-medium text-muted-foreground">{result.label}</div>
              <div className="mt-1 text-3xl font-extrabold text-primary">{result.primary}</div>
              <div className="mt-1 text-xs text-muted-foreground">{result.secondary}</div>
            </div>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="ideal-gas-calculator"
        title="How to Use the Ideal Gas Law (PV = nRT) Calculator"
        steps={[
          "Select the unknown variable you want to solve for: P, V, n, or T.",
          "Enter the other three known values in atm, Liters, moles, and Kelvin.",
          "Read the exact answer along with automatic kPa, mmHg, mL, or °C conversions.",
        ]}
        faqs={[
          {
            question: "How do I convert °C to Kelvin?",
            answer: "Add 273.15 to the Celsius temperature (K = °C + 273.15).",
          },
          {
            question: "What is the volume of 1 mole of ideal gas at STP (273.15 K, 1 atm)?",
            answer: "At 1 atm and 273.15 K, 1 mole occupies approximately 22.41 Liters.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/chemistry-calculator", label: "Chemistry Molarity & pH" },
          { href: "/tools/periodic-lookup", label: "Periodic Table Lookup (1–36)" },
          { href: "/tools/unit-converter", label: "Science Unit Converter" },
        ]}
      />
    </div>
  );
}
