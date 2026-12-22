"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, ShieldAlert, UserCheck } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Category = "GEN" | "OBC" | "SC/ST";

const RELAXATION: Record<Category, number> = {
  GEN: 0,
  OBC: 3,
  "SC/ST": 5,
};

const EXAMS = [
  { name: "UPSC CSE (IAS/IPS)", minAge: 21, maxAge: 32 },
  { name: "GPSC Class 1-2", minAge: 20, maxAge: 35 },
  { name: "SSC CGL", minAge: 18, maxAge: 30 },
  { name: "SSC CHSL", minAge: 18, maxAge: 27 },
  { name: "IBPS PO / Clerk", minAge: 20, maxAge: 30 },
  { name: "Gujarat Police Constable", minAge: 18, maxAge: 33 },
  { name: "NEET UG (Medical)", minAge: 17, maxAge: 99 },
];

export default function MultiExamAgeCheckerPage() {
  const [dob, setDob] = useState("2002-06-15");
  const [asOnDate, setAsOnDate] = useState("2026-08-01");
  const [category, setCategory] = useState<Category>("GEN");

  const stats = useMemo(() => {
    const birth = new Date(dob);
    const ref = new Date(asOnDate);
    if (Number.isNaN(birth.getTime()) || Number.isNaN(ref.getTime())) return null;

    let age = ref.getFullYear() - birth.getFullYear();
    const mDiff = ref.getMonth() - birth.getMonth();
    if (mDiff < 0 || (mDiff === 0 && ref.getDate() < birth.getDate())) {
      age--;
    }
    const relax = RELAXATION[category];

    const list = EXAMS.map((ex) => {
      const effectiveMax = ex.maxAge === 99 ? 99 : ex.maxAge + relax;
      const eligible = age >= ex.minAge && age <= effectiveMax;
      return {
        ...ex,
        effectiveMax,
        eligible,
      };
    });

    return { age, list };
  }, [dob, asOnDate, category]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Multi-Exam Age Eligibility Checker
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Enter your Date of Birth and Category once to check approximate age
          eligibility across GPSC, UPSC, SSC, IBPS, Police, and NEET.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <UserCheck className="h-4 w-4 text-primary" />
            Date of Birth &amp; Category
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label htmlFor="me-dob">Date of Birth</Label>
              <Input
                id="me-dob"
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="me-ref">Age as on Date</Label>
              <Input
                id="me-ref"
                type="date"
                value={asOnDate}
                onChange={(e) => setAsOnDate(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Category</Label>
              <div className="flex gap-1.5">
                {(["GEN", "OBC", "SC/ST"] as Category[]).map((cat) => (
                  <Button
                    key={cat}
                    type="button"
                    size="sm"
                    variant={category === cat ? "default" : "outline"}
                    onClick={() => setCategory(cat)}
                  >
                    {cat}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {stats && (
            <div className="space-y-3">
              <div className="rounded-lg border border-border bg-muted/40 p-3 text-sm">
                Your Age on {asOnDate}:{" "}
                <span className="font-extrabold text-primary">
                  {stats.age} Years
                </span>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {stats.list.map((ex) => (
                  <div
                    key={ex.name}
                    className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5 text-sm"
                  >
                    <div>
                      <div className="font-semibold text-foreground">{ex.name}</div>
                      <div className="text-xs text-muted-foreground">
                        Age Limit: {ex.minAge} –{" "}
                        {ex.effectiveMax === 99 ? "No Upper Limit" : `${ex.effectiveMax} yrs`}
                      </div>
                    </div>
                    {ex.eligible ? (
                      <Badge variant="default" className="gap-1">
                        <CheckCircle2 className="h-3 w-3" />
                        Eligible
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="gap-1 text-muted-foreground">
                        <ShieldAlert className="h-3 w-3" />
                        Not Eligible
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="multi-exam-age-checker"
        title="How to Check Age Eligibility for Multiple Sarkari Exams"
        steps={[
          "Enter your Date of Birth and the reference cut-off date.",
          "Select your Category (GEN, OBC +3 yrs, or SC/ST +5 yrs).",
          "Instantly see your eligibility across UPSC, GPSC, SSC, IBPS, Police, and NEET.",
        ]}
        faqs={[
          {
            question: "Should I still verify the official exam notification?",
            answer:
              "Yes, always verify exact cut-off dates and post-specific age limits in the official recruitment notification.",
          },
          {
            question: "Does NEET UG have an upper age limit?",
            answer:
              "As per NMC rules, there is currently no upper age limit for NEET UG.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/age-calculator", label: "Exact Age Calculator" },
          { href: "/tools/physical-eligibility", label: "Physical & BMI Checker" },
          { href: "/tools/application-tracker", label: "Application Tracker" },
        ]}
      />
    </div>
  );
}
