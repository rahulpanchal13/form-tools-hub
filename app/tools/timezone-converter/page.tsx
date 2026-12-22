"use client";

import { useMemo, useState } from "react";
import { Globe } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const ZONES = [
  { label: "India (IST)", tz: "Asia/Kolkata" },
  { label: "UTC / GMT", tz: "UTC" },
  { label: "US Eastern (EST/EDT)", tz: "America/New_York" },
  { label: "US Pacific (PST/PDT)", tz: "America/Los_Angeles" },
  { label: "UK London (GMT/BST)", tz: "Europe/London" },
  { label: "Australia Sydney (AEST)", tz: "Australia/Sydney" },
];

export default function TimezoneConverterPage() {
  const [istDateTime, setIstDateTime] = useState("2026-12-22T20:00");

  const convertedList = useMemo(() => {
    // Parse input as IST (+05:30)
    const parsed = new Date(`${istDateTime}:00+05:30`);
    if (Number.isNaN(parsed.getTime())) return [];

    return ZONES.map((z) => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: z.tz,
        dateStyle: "medium",
        timeStyle: "short",
        hour12: true,
      }).format(parsed);
      return { ...z, formatted };
    });
  }, [istDateTime]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Abroad Exam &amp; University Timezone Converter
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Pick an India (IST) date &amp; time to instantly see the equivalent time in
          UTC, US EST/PST, UK London, and Australia for GRE, IELTS, and foreign
          admission deadlines.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Globe className="h-4 w-4 text-primary" />
            Select IST Date &amp; Time
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="max-w-xs space-y-1.5">
            <Label htmlFor="tz-ist">India Standard Time (IST)</Label>
            <Input
              id="tz-ist"
              type="datetime-local"
              value={istDateTime}
              onChange={(e) => setIstDateTime(e.target.value)}
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {convertedList.map((item) => (
              <div
                key={item.tz}
                className="rounded-xl border border-border bg-muted/30 p-3.5"
              >
                <div className="text-xs font-semibold text-primary">
                  {item.label}
                </div>
                <div className="mt-1 text-sm font-bold text-foreground">
                  {item.formatted}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="timezone-converter"
        title="How to Convert IST to US, UK, UTC & Australia Time"
        steps={[
          "Select the Date and Time in India Standard Time (IST).",
          "Instantly see the exact local time in UTC, US Eastern, US Pacific, UK London, and Sydney.",
          "Daylight Saving Time (EDT/PDT/BST) is handled automatically by your browser.",
        ]}
        faqs={[
          {
            question: "Does this handle US & UK Daylight Saving Time?",
            answer:
              "Yes, it uses Intl.DateTimeFormat with IANA timezones so summer/winter time shifts are automatically accurate.",
          },
          {
            question: "Who is this tool useful for?",
            answer:
              "Students applying to foreign universities (USA, UK, Canada, Australia) or attending international webinars and GRE/TOEFL slots.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/date-difference", label: "Days Between Dates" },
          { href: "/tools/education-loan-emi", label: "Education Loan EMI" },
          { href: "/tools/application-tracker", label: "Application Tracker" },
        ]}
      />
    </div>
  );
}
