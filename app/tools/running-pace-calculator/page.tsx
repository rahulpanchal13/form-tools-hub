"use client";

import { useMemo, useState } from "react";
import { Timer } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function formatMmSs(totalSeconds: number): string {
  const s = Math.max(0, Math.round(totalSeconds));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, "0")}`;
}

export default function RunningPacePage() {
  const [distanceMeters, setDistanceMeters] = useState("1600");
  const [targetMins, setTargetMins] = useState("5");
  const [targetSecs, setTargetSecs] = useState("30");

  const stats = useMemo(() => {
    const distM = Math.max(100, Number(distanceMeters) || 1600);
    const totalSec =
      Math.max(0, Number(targetMins) || 0) * 60 +
      Math.max(0, Number(targetSecs) || 0);
    const safeSec = Math.max(1, totalSec);

    const laps400 = distM / 400;
    const secPerLap = safeSec / laps400;
    const secPerKm = (safeSec / distM) * 1000;
    const speedKmh = (distM / 1000) / (safeSec / 3600);

    return {
      laps400,
      secPerLap,
      secPerKm,
      speedKmh,
    };
  }, [distanceMeters, targetMins, targetSecs]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Running Pace &amp; 400m Lap Calculator (PET)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Plan your 400m track lap splits and speed for Gujarat Police, PSI, SSC
          GD, and Army Agniveer Physical Efficiency Test (PET).
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Timer className="h-4 w-4 text-primary" />
            Distance &amp; Target Time
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: "1600m (5:30)", d: "1600", m: "5", s: "30" },
              { label: "1600m (6:00)", d: "1600", m: "6", s: "0" },
              { label: "5000m (24:00)", d: "5000", m: "24", s: "0" },
              { label: "800m (3:30)", d: "800", m: "3", s: "30" },
            ].map((p) => (
              <Button
                key={p.label}
                type="button"
                size="sm"
                variant="outline"
                onClick={() => {
                  setDistanceMeters(p.d);
                  setTargetMins(p.m);
                  setTargetSecs(p.s);
                }}
              >
                {p.label}
              </Button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label>Distance (Meters)</Label>
              <Input
                type="number"
                min={100}
                value={distanceMeters}
                onChange={(e) => setDistanceMeters(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Target Minutes</Label>
              <Input
                type="number"
                min={0}
                value={targetMins}
                onChange={(e) => setTargetMins(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Target Seconds</Label>
              <Input
                type="number"
                min={0}
                max={59}
                value={targetSecs}
                onChange={(e) => setTargetSecs(e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-3 rounded-xl border border-border bg-muted/40 p-4 text-center sm:grid-cols-3">
            <div>
              <div className="text-xs text-muted-foreground">
                Required Time / 400m Lap
              </div>
              <div className="mt-1 text-3xl font-extrabold text-primary">
                {formatMmSs(stats.secPerLap)}
              </div>
              <div className="text-[11px] text-muted-foreground">
                Total {Number(stats.laps400.toFixed(2))} laps
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Pace per Km</div>
              <div className="mt-1 text-2xl font-bold text-foreground">
                {formatMmSs(stats.secPerKm)} / km
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Required Speed</div>
              <div className="mt-1 text-2xl font-bold text-foreground">
                {stats.speedKmh.toFixed(2)} km/h
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="running-pace-calculator"
        title="How to Plan 400m Track Laps for Police & Army PET"
        steps={[
          "Select a preset (1600m, 5000m, 800m) or enter your custom distance in meters.",
          "Enter your target qualification time in Minutes and Seconds.",
          "View the exact time per 400m round, pace per km, and required speed in km/h.",
        ]}
        faqs={[
          {
            question: "How many 400m rounds are in a 1600m race?",
            answer: "A 1600m race equals 4 complete laps on a standard 400m track.",
          },
          {
            question: "How many 400m rounds are in a 5km (5000m) race?",
            answer: "5000 meters equals 12.5 laps on a 400m track.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/physical-eligibility", label: "Physical & BMI Checker" },
          { href: "/tools/mock-stopwatch", label: "Mock Lap Stopwatch" },
          { href: "/tools/age-calculator", label: "Exam Age Calculator" },
        ]}
      />
    </div>
  );
}
