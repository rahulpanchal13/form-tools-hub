"use client";

import { useEffect, useMemo, useState } from "react";
import { Calculator } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Alert } from "@/components/ui/alert";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const RELAXATIONS = [
  { label: "General / Unreserved", extraYears: 0 },
  { label: "OBC / SEBC (Non-Creamy Layer)", extraYears: 3 },
  { label: "SC / ST", extraYears: 5 },
  { label: "PwBD (Divyang)", extraYears: 10 },
];

export default function AgeCalculatorPage() {
  const [dob, setDob] = useState("2001-05-15");
  const [cutoff, setCutoff] = useState("2026-08-01");
  const [maxLimit, setMaxLimit] = useState(35);

  useEffect(() => {
    setCutoff(new Date().toISOString().slice(0, 10));
  }, []);

  const result = useMemo(() => {
    if (!dob || !cutoff) return null;
    const birth = new Date(`${dob}T00:00:00`);
    const target = new Date(`${cutoff}T00:00:00`);
    if (isNaN(birth.getTime()) || isNaN(target.getTime()) || target < birth) {
      return { error: "Cut-off date must be on or after Date of Birth." };
    }

    let years = target.getFullYear() - birth.getFullYear();
    let months = target.getMonth() - birth.getMonth();
    let days = target.getDate() - birth.getDate();

    if (days < 0) {
      const prevMonthDays = new Date(target.getFullYear(), target.getMonth(), 0).getDate();
      days += prevMonthDays;
      months -= 1;
    }
    if (months < 0) {
      months += 12;
      years -= 1;
    }

    const totalDays = Math.floor(
      (target.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24)
    );

    return { years, months, days, totalDays };
  }, [dob, cutoff]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Exam Age & Eligibility Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate your exact age in Years, Months, and Days as of any notification
          cut-off date (OJAS, GPSC, SSC, UPSC, Banking).
        </p>
      </div>

      <Card>
        <CardContent className="space-y-5 p-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label>Date of Birth (DOB)</Label>
              <Input type="date" value={dob} onChange={(e) => setDob(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label>Age as on (Cut-off Date)</Label>
              <Input
                type="date"
                value={cutoff}
                onChange={(e) => setCutoff(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Exam General Max Age (Years)</Label>
              <Input
                type="number"
                min={16}
                max={65}
                value={maxLimit}
                onChange={(e) => setMaxLimit(Number(e.target.value) || 35)}
              />
            </div>
          </div>

          {result && "error" in result ? (
            <Alert variant="destructive">{result.error}</Alert>
          ) : result ? (
            <div className="space-y-4">
              <div className="rounded-xl border border-primary/30 bg-primary/10 p-5 text-center">
                <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                  <Calculator className="h-4 w-4" />
                  Exact Age on Cut-Off Date
                </div>
                <p className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
                  {result.years} Years, {result.months} Months, {result.days} Days
                </p>
                <p className="mt-1 text-xs font-medium text-muted-foreground">
                  Total: {result.totalDays.toLocaleString()} days
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {RELAXATIONS.map((rel) => {
                  const effectiveMax = maxLimit + rel.extraYears;
                  const eligible =
                    result.years < effectiveMax ||
                    (result.years === effectiveMax &&
                      result.months === 0 &&
                      result.days === 0);
                  return (
                    <div
                      key={rel.label}
                      className={`rounded-xl border p-3.5 ${
                        eligible
                          ? "border-emerald-500/30 bg-emerald-500/10"
                          : "border-destructive/30 bg-destructive/10"
                      }`}
                    >
                      <p className="text-xs font-bold text-foreground">{rel.label}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        Max Limit: {effectiveMax} yrs (+{rel.extraYears} yrs relaxation)
                      </p>
                      <p
                        className={`mt-1 text-xs font-bold ${
                          eligible
                            ? "text-emerald-700 dark:text-emerald-400"
                            : "text-destructive dark:text-red-400"
                        }`}
                      >
                        {eligible
                          ? "Eligible (Age within limit)"
                          : "Over-age for this limit"}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />

      <SeoContentSection
        toolId="age-calculator"
        title="How to Calculate Exact Exam Age on Cut-Off Date"
        steps={[
          "Select your Date of Birth (DOB) as printed on your 10th marksheet / LC.",
          "Enter the Cut-Off Date mentioned in the exam notification (e.g., 01-08-2026).",
          "Enter the General category maximum age limit (e.g., 30, 33, or 35 years).",
          "Instantly view your exact age in Years, Months, and Days along with OBC (+3 yrs), SC/ST (+5 yrs), and PwBD (+10 yrs) eligibility.",
        ]}
        faqs={[
          {
            question: "Why do government forms ask for age in Years, Months, and Days?",
            answer:
              "Portals like OJAS, GPSC, SSC, and UPSC verify eligibility strictly against a specific cut-off date, down to the exact day.",
          },
          {
            question: "Are category age relaxations automatically calculated?",
            answer:
              "Yes, standard central/state relaxations (+3 yrs for OBC/SEBC, +5 yrs for SC/ST, +10 yrs for PwBD) are shown automatically.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/percentage-cgpa", label: "Percentage & CGPA Calc" },
          { href: "/tools/photo-resizer", label: "Photo & Sign Resizer" },
          { href: "/presets/ojas-photo-resizer", label: "OJAS Photo Preset" },
        ]}
      />
    </div>
  );
}
