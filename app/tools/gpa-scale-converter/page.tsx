"use client";

import { useMemo, useState } from "react";
import { Globe } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function GpaScaleConverterPage() {
  const [inputMode, setInputMode] = useState<"cgpa10" | "percent">("cgpa10");
  const [value, setValue] = useState("8.2");

  const stats = useMemo(() => {
    const raw = Math.max(0, Number(value) || 0);
    const cgpa10 =
      inputMode === "cgpa10"
        ? Math.min(10, raw)
        : Math.min(10, raw / 10);
    const percent =
      inputMode === "percent"
        ? Math.min(100, raw)
        : Math.min(100, cgpa10 > 0.5 ? (cgpa10 - 0.5) * 10 : cgpa10 * 10);

    // Common WES/US 4.0 proportional estimate & German Bavarian (1.0 best, 4.0 pass)
    const usGpa4 = Math.min(4.0, Math.max(0, (cgpa10 / 10) * 4.0));
    const germanGpa =
      cgpa10 >= 4.0
        ? Math.min(4.0, Math.max(1.0, 1 + 3 * ((10 - cgpa10) / (10 - 4))))
        : 5.0;

    return { cgpa10, percent, usGpa4, germanGpa };
  }, [inputMode, value]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          10-Point CGPA / % to 4.0 US &amp; German GPA Converter
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Estimate your 4.0 US GPA and German Grade (Modified Bavarian Formula) from
          your Indian 10-Point CGPA or Percentage for abroad university applications.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 space-y-0">
          <CardTitle className="flex items-center gap-2 text-base">
            <Globe className="h-4 w-4 text-primary" />
            Enter Your Score
          </CardTitle>
          <div className="flex gap-2">
            <Button
              type="button"
              size="sm"
              variant={inputMode === "cgpa10" ? "default" : "outline"}
              onClick={() => {
                setInputMode("cgpa10");
                setValue("8.2");
              }}
            >
              10-Point CGPA
            </Button>
            <Button
              type="button"
              size="sm"
              variant={inputMode === "percent" ? "default" : "outline"}
              onClick={() => {
                setInputMode("percent");
                setValue("78");
              }}
            >
              Percentage (%)
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="max-w-xs space-y-1.5">
            <Label htmlFor="gpa-val">
              {inputMode === "cgpa10" ? "CGPA (0 – 10)" : "Percentage (0 – 100%)"}
            </Label>
            <Input
              id="gpa-val"
              type="number"
              step="0.01"
              min={0}
              max={inputMode === "cgpa10" ? 10 : 100}
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-muted/40 p-4 text-center">
              <div className="text-xs text-muted-foreground">US GPA (4.0 Scale)</div>
              <div className="mt-1 text-3xl font-extrabold text-primary">
                {stats.usGpa4.toFixed(2)} / 4.0
              </div>
            </div>
            <div className="rounded-xl border border-border bg-muted/40 p-4 text-center">
              <div className="text-xs text-muted-foreground">German Grade (1–4)</div>
              <div className="mt-1 text-3xl font-extrabold text-foreground">
                {stats.germanGpa.toFixed(2)}
              </div>
            </div>
            <div className="rounded-xl border border-border bg-muted/40 p-4 text-center">
              <div className="text-xs text-muted-foreground">
                {inputMode === "cgpa10" ? "Approx. %" : "Approx. 10-Pt CGPA"}
              </div>
              <div className="mt-1 text-2xl font-bold text-foreground">
                {inputMode === "cgpa10"
                  ? `${stats.percent.toFixed(1)}%`
                  : stats.cgpa10.toFixed(2)}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="gpa-scale-converter"
        title="How to Convert 10-Point CGPA to 4.0 US & German GPA"
        steps={[
          "Select 10-Point CGPA or Percentage (%) as your input.",
          "Enter your overall university score.",
          "View your estimated 4.0 US GPA and German Modified Bavarian Grade.",
        ]}
        faqs={[
          {
            question: "What is a good German grade on the 1.0–4.0 scale?",
            answer:
              "In Germany, 1.0 is the highest grade and 4.0 is the minimum passing grade; anything below 2.0 is considered very good.",
          },
          {
            question: "Do US universities require official WES evaluation?",
            answer:
              "Many US/Canadian universities accept self-reported 10-point CGPA or request an official WES evaluation during admission.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/sgpa-calculator", label: "SGPA to CGPA Calc" },
          { href: "/tools/timezone-converter", label: "Abroad Timezone Conv" },
          { href: "/tools/education-loan-emi", label: "Education Loan EMI" },
        ]}
      />
    </div>
  );
}
