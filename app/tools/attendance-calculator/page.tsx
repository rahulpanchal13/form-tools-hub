"use client";

import { useMemo, useState } from "react";
import { CalendarCheck, CheckCircle2, AlertTriangle, Plus, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface SubjectRow {
  name: string;
  attended: number;
  total: number;
}

function calcAttendanceStats(attended: number, total: number, targetPct: number) {
  const safeTotal = Math.max(0, total);
  const safeAttended = Math.min(safeTotal, Math.max(0, attended));
  const currentPct = safeTotal > 0 ? (safeAttended / safeTotal) * 100 : 0;

  if (safeTotal === 0) {
    return {
      currentPct: 0,
      isSafe: true,
      classesNeeded: 0,
      bunkable: 0,
    };
  }

  if (currentPct < targetPct) {
    // Solve (attended + x) / (total + x) >= target / 100
    const denom = 100 - targetPct;
    const classesNeeded =
      denom > 0
        ? Math.max(0, Math.ceil((targetPct * safeTotal - 100 * safeAttended) / denom))
        : 0;
    return {
      currentPct,
      isSafe: false,
      classesNeeded,
      bunkable: 0,
    };
  }

  // Solve attended / (total + x) >= target / 100
  const bunkable =
    targetPct > 0
      ? Math.max(0, Math.floor((100 * safeAttended - targetPct * safeTotal) / targetPct))
      : 0;
  return {
    currentPct,
    isSafe: true,
    classesNeeded: 0,
    bunkable,
  };
}

export default function AttendanceCalculatorPage() {
  const [attended, setAttended] = useState<string>("42");
  const [total, setTotal] = useState<string>("60");
  const [targetPct, setTargetPct] = useState<number>(75);
  const [subjects, setSubjects] = useState<SubjectRow[]>([
    { name: "Mathematics", attended: 18, total: 22 },
    { name: "Data Structures", attended: 14, total: 20 },
  ]);

  const attendedNum = Math.max(0, Number(attended) || 0);
  const totalNum = Math.max(0, Number(total) || 0);

  const stats = useMemo(
    () => calcAttendanceStats(attendedNum, totalNum, targetPct),
    [attendedNum, totalNum, targetPct]
  );

  function addSubject() {
    setSubjects((prev) => [
      ...prev,
      { name: `Subject ${prev.length + 1}`, attended: 15, total: 20 },
    ]);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          75% Attendance Calculator (Bunk &amp; Required Classes)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Check your current attendance percentage, how many classes you must attend to
          reach {targetPct}%, or how many lectures you can safely bunk.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarCheck className="h-5 w-5 text-primary" />
              Enter Lecture Counts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="attended-input">Classes Attended</Label>
                <Input
                  id="attended-input"
                  type="number"
                  min={0}
                  value={attended}
                  onChange={(e) => setAttended(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="total-input">Total Classes Held</Label>
                <Input
                  id="total-input"
                  type="number"
                  min={0}
                  value={total}
                  onChange={(e) => setTotal(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Required Attendance Target (%)</Label>
              <div className="flex flex-wrap gap-2">
                {[70, 75, 80, 85].map((pct) => (
                  <Button
                    key={pct}
                    type="button"
                    size="sm"
                    variant={targetPct === pct ? "default" : "outline"}
                    onClick={() => setTargetPct(pct)}
                  >
                    {pct}%
                  </Button>
                ))}
                <Input
                  type="number"
                  min={1}
                  max={99}
                  value={targetPct}
                  onChange={(e) =>
                    setTargetPct(Math.min(99, Math.max(1, Number(e.target.value) || 75)))
                  }
                  className="h-8 w-20 text-center text-sm"
                  aria-label="Custom target percentage"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Attendance Status</CardTitle>
              <Badge variant={stats.isSafe ? "default" : "destructive"}>
                {stats.isSafe ? "On Track" : "Below Target"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-xl border border-border bg-muted/40 p-4 text-center">
              <div className="text-xs font-medium text-muted-foreground">
                Current Attendance
              </div>
              <div className="mt-1 text-4xl font-extrabold tracking-tight text-foreground">
                {stats.currentPct.toFixed(2)}%
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                {Math.min(attendedNum, totalNum)} / {totalNum} lectures attended
              </div>
            </div>

            {totalNum === 0 ? (
              <p className="text-sm text-muted-foreground">
                Enter total classes held to calculate required or bunkable lectures.
              </p>
            ) : stats.isSafe ? (
              <div className="flex items-start gap-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  You can safely bunk{" "}
                  <span className="font-bold">{stats.bunkable}</span>{" "}
                  {stats.bunkable === 1 ? "lecture" : "lectures"} and still stay at or
                  above <span className="font-semibold">{targetPct}%</span>.
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-2.5 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-800 dark:text-amber-300">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  You need to attend{" "}
                  <span className="font-bold">{stats.classesNeeded}</span>{" "}
                  {stats.classesNeeded === 1 ? "class" : "classes"} in a row to reach{" "}
                  <span className="font-semibold">{targetPct}%</span>.
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-base">Subject-Wise Quick Tracker</CardTitle>
          <Button type="button" size="sm" variant="secondary" onClick={addSubject}>
            <Plus className="h-3.5 w-3.5" />
            Add Subject
          </Button>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-12 gap-2 px-1 text-xs font-semibold text-muted-foreground">
            <span className="col-span-4">Subject</span>
            <span className="col-span-3">Attended</span>
            <span className="col-span-3">Total</span>
            <span className="col-span-2 text-right">Status</span>
          </div>
          {subjects.map((sub, idx) => {
            const subStats = calcAttendanceStats(sub.attended, sub.total, targetPct);
            return (
              <div key={idx} className="grid grid-cols-12 items-center gap-2">
                <Input
                  value={sub.name}
                  onChange={(e) => {
                    const copy = [...subjects];
                    copy[idx].name = e.target.value;
                    setSubjects(copy);
                  }}
                  className="col-span-4 h-9 text-sm"
                />
                <Input
                  type="number"
                  min={0}
                  value={sub.attended}
                  onChange={(e) => {
                    const copy = [...subjects];
                    copy[idx].attended = Math.max(0, Number(e.target.value) || 0);
                    setSubjects(copy);
                  }}
                  className="col-span-3 h-9 text-sm"
                />
                <Input
                  type="number"
                  min={0}
                  value={sub.total}
                  onChange={(e) => {
                    const copy = [...subjects];
                    copy[idx].total = Math.max(0, Number(e.target.value) || 0);
                    setSubjects(copy);
                  }}
                  className="col-span-2 h-9 text-sm"
                />
                <div className="col-span-2 text-right text-xs font-semibold">
                  <span
                    className={
                      subStats.isSafe
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-destructive"
                    }
                  >
                    {subStats.currentPct.toFixed(0)}%
                  </span>
                  <div className="text-[10px] font-normal text-muted-foreground">
                    {subStats.isSafe
                      ? `Bunk ${subStats.bunkable}`
                      : `Need +${subStats.classesNeeded}`}
                  </div>
                </div>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  className="col-span-1 h-8 w-8 text-muted-foreground hover:text-destructive"
                  disabled={subjects.length <= 1}
                  onClick={() =>
                    setSubjects((prev) => prev.filter((_, i) => i !== idx))
                  }
                  aria-label="Remove subject"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="attendance-calculator"
        title="How to Use the 75% Attendance & Bunk Calculator"
        steps={[
          "Enter your total Classes Attended and Total Classes Held so far.",
          "Pick your required target (75%, 80%, 85%, or a custom percentage).",
          "Instantly see how many classes you must attend in a row or how many lectures you can safely bunk.",
        ]}
        faqs={[
          {
            question: "How is required classes calculated?",
            answer:
              "It solves (Attended + X) / (Total + X) >= Target% so you know the exact consecutive classes needed.",
          },
          {
            question: "Can I track individual subjects?",
            answer:
              "Yes, use the Subject-Wise Quick Tracker table below the main calculator to track every course separately.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/sgpa-calculator", label: "SGPA to CGPA Calc" },
          { href: "/tools/target-cgpa-calculator", label: "Target CGPA Predictor" },
          { href: "/tools/study-timer", label: "Study Timer" },
        ]}
      />
    </div>
  );
}
