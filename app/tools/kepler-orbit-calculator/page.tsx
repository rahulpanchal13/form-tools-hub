"use client";

import { useMemo, useState } from "react";
import { Orbit } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const G = 6.6743e-11;

export default function KeplerOrbitCalculatorPage() {
  const [centralMassKg, setCentralMassKg] = useState("5.972e24"); // Earth
  const [radiusKm, setRadiusKm] = useState("42164"); // Geostationary

  const result = useMemo(() => {
    const m = Math.max(1e10, parseFloat(centralMassKg) || 5.972e24);
    const rM = Math.max(1000, (parseFloat(radiusKm) || 42164) * 1000);

    const periodS = 2 * Math.PI * Math.sqrt((rM * rM * rM) / (G * m));
    const hours = periodS / 3600;
    const days = hours / 24;
    const speedKms = Math.sqrt((G * m) / rM) / 1000;

    return {
      hours: hours.toFixed(2),
      days: days.toFixed(3),
      speedKms: speedKms.toFixed(3),
    };
  }, [centralMassKg, radiusKm]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Kepler&apos;s Third Law &amp; Orbital Period Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate Orbital Period (<span className="font-mono">T² = 4π²r³/GM</span>) and Orbital Speed for planets and satellites.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" onClick={() => { setCentralMassKg("5.972e24"); setRadiusKm("42164"); }}>
          Earth Geostationary (42,164 km)
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={() => { setCentralMassKg("1.989e30"); setRadiusKm("149600000"); }}>
          Earth around Sun (1 AU)
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Orbit className="h-4 w-4 text-primary" />
            Orbital Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Central Body Mass M (kg)</label>
              <Input value={centralMassKg} onChange={(e) => setCentralMassKg(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Orbital Radius r (km)</label>
              <Input type="number" step="any" min={1} value={radiusKm} onChange={(e) => setRadiusKm(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Orbital Period (Hours)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.hours} hrs</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Orbital Period (Days)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.days} days</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Orbital Speed (v)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.speedKms} km/s</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="kepler-orbit-calculator"
        title="How to Use Kepler's Third Law Calculator"
        steps={[
          "Choose a preset (Geostationary or 1 AU) or enter Central Mass M (kg) and Orbital Radius r (km).",
          "Read Orbital Period in hours/days and Orbital Speed in km/s.",
        ]}
        faqs={[
          { question: "What is the period of a Geostationary satellite?", answer: "24 hours (1 sidereal day ~23.93 hrs) at r ≈ 42,164 km from Earth's center." },
        ]}
        relatedLinks={[
          { href: "/tools/gravitation-orbit-calculator", label: "Gravitation & Escape Speed" },
          { href: "/tools/circular-motion-calculator", label: "Circular Motion & Banking" },
        ]}
      />
    </div>
  );
}
