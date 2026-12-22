"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, GraduationCap, ShieldAlert } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Category = "GEN" | "EWS" | "OBC" | "SC" | "ST";
type CourseLevel = "11-12" | "Diploma" | "Degree (B.E/B.Sc/B.Com)" | "Medical";

export default function ScholarshipEligibilityPage() {
  const [income, setIncome] = useState("350000");
  const [percent, setPercent] = useState("82");
  const [category, setCategory] = useState<Category>("GEN");
  const [course, setCourse] = useState<CourseLevel>("Degree (B.E/B.Sc/B.Com)");

  const schemes = useMemo(() => {
    const inc = Math.max(0, Number(income) || 0);
    const pct = Math.min(100, Math.max(0, Number(percent) || 0));

    const mysyOk =
      inc <= 600000 &&
      pct >= 80 &&
      course !== "11-12";

    const digitalGujOk =
      (category === "SC" || category === "ST" || category === "OBC") &&
      inc <= 250000;

    const nspCssOk =
      inc <= 450000 &&
      pct >= 80 &&
      (course === "Degree (B.E/B.Sc/B.Com)" || course === "Medical");

    const ewsSchemeOk =
      (category === "EWS" || category === "GEN") && inc <= 800000 && pct >= 60;

    return [
      {
        name: "MYSY (Mukhyamantri Yuva Swavalamban Yojana)",
        rule: "Income ≤ ₹6L • 12th/10th ≥ 80% • Diploma/Degree/Medical",
        eligible: mysyOk,
      },
      {
        name: "Digital Gujarat Post-Matric Scholarship",
        rule: "SC / ST / OBC (SEBC) • Family Income ≤ ₹2.5L",
        eligible: digitalGujOk,
      },
      {
        name: "NSP Central Sector Scholarship (PM-USP)",
        rule: "Income ≤ ₹4.5L • 12th ≥ 80% • Regular Degree Course",
        eligible: nspCssOk,
      },
      {
        name: "State EWS / Merit-cum-Means Assistance",
        rule: "EWS / General • Income ≤ ₹8L • ≥ 60% Marks",
        eligible: ewsSchemeOk,
      },
    ];
  }, [income, percent, category, course]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Student Scholarship Eligibility Checker
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Check your approximate eligibility for MYSY, Digital Gujarat, and NSP
          scholarships based on Family Income, Category, Course, and Percentage.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <GraduationCap className="h-4 w-4 text-primary" />
            Student Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="sch-inc">Annual Family Income (₹)</Label>
              <Input
                id="sch-inc"
                type="number"
                min={0}
                step={25000}
                value={income}
                onChange={(e) => setIncome(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="sch-pct">Last Board / Exam Percentage (%)</Label>
              <Input
                id="sch-pct"
                type="number"
                min={0}
                max={100}
                value={percent}
                onChange={(e) => setPercent(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Category</Label>
            <div className="flex flex-wrap gap-1.5">
              {(["GEN", "EWS", "OBC", "SC", "ST"] as Category[]).map((c) => (
                <Button
                  key={c}
                  type="button"
                  size="sm"
                  variant={category === c ? "default" : "outline"}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Current Course Level</Label>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  "11-12",
                  "Diploma",
                  "Degree (B.E/B.Sc/B.Com)",
                  "Medical",
                ] as CourseLevel[]
              ).map((lvl) => (
                <Button
                  key={lvl}
                  type="button"
                  size="sm"
                  variant={course === lvl ? "secondary" : "outline"}
                  onClick={() => setCourse(lvl)}
                >
                  {lvl}
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 pt-2">
            {schemes.map((s) => (
              <div
                key={s.name}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border px-3.5 py-3 text-sm"
              >
                <div>
                  <div className="font-semibold text-foreground">{s.name}</div>
                  <div className="text-xs text-muted-foreground">{s.rule}</div>
                </div>
                {s.eligible ? (
                  <Badge variant="default" className="gap-1">
                    <CheckCircle2 className="h-3 w-3" />
                    Likely Eligible
                  </Badge>
                ) : (
                  <Badge variant="outline" className="gap-1 text-muted-foreground">
                    <ShieldAlert className="h-3 w-3" />
                    Check Criteria
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="scholarship-eligibility"
        title="How to Check Scholarship Eligibility & Prepare Documents"
        steps={[
          "Enter your Annual Family Income (as per Income Certificate) and Last Exam Percentage.",
          "Select your Category and Course Level.",
          "Review eligible schemes and prepare your Income, Caste, Marksheet, and Fee Receipt PDFs.",
        ]}
        faqs={[
          {
            question: "What documents are usually needed for MYSY & Digital Gujarat?",
            answer:
              "Income Certificate, Caste/EWS Certificate, Aadhaar Card, Bank Passbook, Marksheet, Bonafide, and Fee Receipt.",
          },
          {
            question: "Is this an official government portal?",
            answer:
              "No, this is an informational eligibility helper; always apply on the official mysy.guj.nic.in, digitalgujarat.gov.in, or scholarships.gov.in portals.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/self-attest-pdf", label: "Self-Attested & Watermark" },
          { href: "/tools/pdf-merger", label: "PDF Merger" },
          { href: "/tools/application-tracker", label: "Application Tracker" },
        ]}
      />
    </div>
  );
}
