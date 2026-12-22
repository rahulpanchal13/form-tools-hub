"use client";

import { useMemo, useState } from "react";
import { CalendarRange } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function DateDifferencePage() {
  const [startDate, setStartDate] = useState("2026-12-22");
  const [endDate, setEndDate] = useState("2027-05-15");

  const diff = useMemo(() => {
    const d1 = new Date(startDate);
    const d2 = new Date(endDate);
    if (Number.isNaN(d1.getTime()) || Number.isNaN(d2.getTime())) {
      return null;
    }

    const [earlier, later] = d1 <= d2 ? [d1, d2] : [d2, d1];
    const totalDays = Math.round(
      (later.getTime() - earlier.getTime()) / (1000 * 60 * 60 * 24)
    );
    const totalWeeks = Math.floor(totalDays / 7);
    const remWeekDays = totalDays % 7;

    let years = later.getFullYear() - earlier.getFullYear();
    let months = later.getMonth() - earlier.getMonth();
    let days = later.getDate() - earlier.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonth = new Date(later.getFullYear(), later.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    return {
      totalDays,
      totalWeeks,
      remWeekDays,
      years,
      months,
      days,
      totalHours: totalDays * 24,
    };
  }, [startDate, endDate]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Days Between Two Dates &amp; Exam Gap Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Find the exact number of days, weeks, months, and years between two dates
          for exam preparation gaps, internships, or form eligibility.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <CalendarRange className="h-4 w-4 text-primary" />
            Select Start &amp; End Date
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="dd-start">Start Date</Label>
              <Input
                id="dd-start"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="dd-end">End Date</Label>
              <Input
                id="dd-end"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </div>

          {diff && (
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-border bg-muted/40 p-4 text-center">
                <div className="text-xs text-muted-foreground">Total Days</div>
                <div className="mt-1 text-3xl font-extrabold text-primary">
                  {diff.totalDays.toLocaleString()}
                </div>
                <div className="mt-0.5 text-xs text-muted-foreground">
                  {diff.totalHours.toLocaleString()} hours
                </div>
              </div>

              <div className="rounded-xl border border-border bg-muted/40 p-4 text-center">
                <div className="text-xs text-muted-foreground">
                  Years, Months &amp; Days
                </div>
                <div className="mt-1 text-xl font-bold text-foreground">
                  {diff.years}y {diff.months}m {diff.days}d
                </div>
              </div>

              <div className="rounded-xl border border-border bg-muted/40 p-4 text-center">
                <div className="text-xs text-muted-foreground">Weeks &amp; Days</div>
                <div className="mt-1 text-xl font-bold text-foreground">
                  {diff.totalWeeks} weeks, {diff.remWeekDays} days
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="date-difference"
        title="How to Calculate Days Between Two Dates"
        steps={[
          "Pick the Start Date (e.g. today or your first exam date).",
          "Pick the End Date (e.g. target exam date or internship end date).",
          "Instantly see Total Days, Hours, Weeks, and Years/Months/Days.",
        ]}
        faqs={[
          {
            question: "Does it handle leap years automatically?",
            answer:
              "Yes, it uses exact calendar dates so leap years and 30/31-day months are calculated accurately.",
          },
          {
            question: "What if I want to check my exact age for a sarkari exam?",
            answer:
              "Use our dedicated Exam Age Calculator for exact cut-off age verification.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/age-calculator", label: "Exam Age Calculator" },
          { href: "/tools/study-timer", label: "Exam Countdown Timer" },
          { href: "/tools/attendance-calculator", label: "75% Attendance Calc" },
        ]}
      />
    </div>
  );
}
