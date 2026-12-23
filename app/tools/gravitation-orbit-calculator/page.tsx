"use client";

import { useMemo, useState } from "react";
import { Globe } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const G_CONST = 6.6743e-11;

export default function GravitationOrbitCalculatorPage() {
  const [planetMassKg, setPlanetMassKg] = useState("5.972e24"); // Earth
  const [planetRadiusKm, setPlanetRadiusKm] = useState("6371"); // Earth
  const [altitudeKm, setAltitudeKm] = useState("400"); // ISS orbit

  const setEarth = () => {
    setPlanetMassKg("5.972e24");
    setPlanetRadiusKm("6371");
  };

  const setMoon = () => {
    setPlanetMassKg("7.342e22");
    setPlanetRadiusKm("1737.4");
  };

  const result = useMemo(() => {
    const M = Math.max(1e10, parseFloat(planetMassKg) || 5.972e24);
    const R = Math.max(1000, (parseFloat(planetRadiusKm) || 6371) * 1000);
    const h = Math.max(0, (parseFloat(altitudeKm) || 0) * 1000);
    const r = R + h;

    const gSurface = (G_CONST * M) / (R * R);
    const gAltitude = (G_CONST * M) / (r * r);
    const vEscapeSurface = Math.sqrt((2 * G_CONST * M) / R) / 1000; // km/s
    const vOrbital = Math.sqrt((G_CONST * M) / r) / 1000; // km/s

    return {
      gSurface: gSurface.toFixed(2),
      gAltitude: gAltitude.toFixed(2),
      vEscapeSurface: vEscapeSurface.toFixed(3),
      vOrbital: vOrbital.toFixed(3),
    };
  }, [planetMassKg, planetRadiusKm, altitudeKm]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Gravitation, Escape &amp; Orbital Velocity Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate Surface Gravity (<span className="font-mono">g</span>), Gravity at Altitude (<span className="font-mono">g_h</span>), Orbital Speed (<span className="font-mono">v₀</span>), and Escape Velocity (<span className="font-mono">vₑ</span>).
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" onClick={setEarth}>
          Preset: Earth
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={setMoon}>
          Preset: Moon
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Globe className="h-4 w-4 text-primary" />
            Planet &amp; Orbit Parameters
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Planet Mass M (kg)</label>
              <Input value={planetMassKg} onChange={(e) => setPlanetMassKg(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Planet Radius R (km)</label>
              <Input type="number" step="any" min={1} value={planetRadiusKm} onChange={(e) => setPlanetRadiusKm(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Satellite Altitude h (km)</label>
              <Input type="number" step="any" min={0} value={altitudeKm} onChange={(e) => setAltitudeKm(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Surface Gravity (g)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.gSurface} m/s²</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Gravity at h (g_h)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.gAltitude} m/s²</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Orbital Speed (v₀)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.vOrbital} km/s</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Escape Speed (vₑ)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.vEscapeSurface} km/s</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="gravitation-orbit-calculator"
        title="How to Use the Gravitation & Orbit Calculator"
        steps={[
          "Select Preset: Earth or Moon, or enter any planet's Mass (kg) and Radius (km).",
          "Enter Satellite Altitude h above the surface in kilometers.",
          "Read Surface Gravity, Altitude Gravity, Orbital Velocity, and Escape Velocity.",
        ]}
        faqs={[
          {
            question: "What is the relationship between Escape Velocity and Orbital Velocity near the surface?",
            answer: "v_escape = √2 × v_orbital. On Earth, v_orbital ≈ 7.91 km/s and v_escape ≈ 11.19 km/s.",
          },
          {
            question: "Does Escape Velocity depend on the mass of the rocket?",
            answer: "No, v_e = √(2GM/R) is independent of the escaping object's mass.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/physics-motion-calculator", label: "Kinematics & Projectile" },
          { href: "/tools/shm-pendulum-calculator", label: "SHM & Pendulum Calc" },
          { href: "/tools/scientific-notation", label: "Scientific Notation" },
        ]}
      />
    </div>
  );
}
