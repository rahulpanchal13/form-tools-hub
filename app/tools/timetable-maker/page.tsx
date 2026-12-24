"use client";

import { useState } from "react";
import { CalendarDays, Plus, Printer, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

interface TimeRow {
  time: string;
  cells: string[];
}

export default function TimetableMakerPage() {
  const [title, setTitle] = useState("Semester 3 — Weekly Class & Study Timetable");
  const [subtitle, setSubtitle] = useState("Academic Year 2026–2027 • Room 204");
  const [rows, setRows] = useState<TimeRow[]>([
    {
      time: "09:00 – 10:00",
      cells: ["Maths-III", "DSA", "DBMS", "Maths-III", "OS", "Revision"],
    },
    {
      time: "10:00 – 11:00",
      cells: ["DSA", "OS", "Maths-III", "DBMS", "DSA Lab", "Mock Test"],
    },
    {
      time: "11:15 – 12:15",
      cells: ["DBMS", "English", "OS", "DSA", "DSA Lab", "Self Study"],
    },
    {
      time: "01:00 – 02:00",
      cells: ["OS Lab", "DBMS Lab", "Library", "OS", "Maths-III", "—"],
    },
  ]);

  function addRow() {
    setRows((prev) => [
      ...prev,
      { time: "02:00 – 03:00", cells: ["", "", "", "", "", ""] },
    ]);
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Weekly College &amp; Study Timetable Maker
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Edit your Monday–Saturday lecture or exam study schedule and print or save
            as a clean A4 PDF.
          </p>
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={addRow}>
            <Plus className="h-4 w-4" />
            Add Time Slot
          </Button>
          <Button type="button" size="lg" onClick={() => window.print()}>
            <Printer className="h-4 w-4" />
            Print / Save as PDF
          </Button>
        </div>
      </div>

      <Card className="no-print">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <CalendarDays className="h-4 w-4 text-primary" />
            Timetable Header
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <Label>Timetable Title</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="space-y-1">
            <Label>Subtitle / Batch / Room</Label>
            <Input value={subtitle} onChange={(e) => setSubtitle(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      {/* Printable Timetable Sheet */}
      <div className="overflow-x-auto rounded-xl border border-border bg-card p-5 text-foreground shadow-sm print:border-0 print:bg-white print:p-0 print:text-slate-900 print:shadow-none">
        <div className="mb-4 text-center">
          <h2 className="text-xl font-extrabold text-foreground print:text-slate-900">{title}</h2>
          {subtitle && (
            <p className="mt-0.5 text-xs font-medium text-muted-foreground print:text-slate-600">{subtitle}</p>
          )}
        </div>

        <table className="w-full min-w-[680px] border-collapse text-sm">
          <thead>
            <tr className="bg-muted text-foreground print:bg-slate-900 print:text-white">
              <th className="border border-border px-3 py-2 text-left text-xs font-bold uppercase tracking-wider print:border-slate-700">
                Time Slot
              </th>
              {DAYS.map((day) => (
                <th
                  key={day}
                  className="border border-border px-3 py-2 text-center text-xs font-bold uppercase tracking-wider print:border-slate-700"
                >
                  {day}
                </th>
              ))}
              <th className="no-print w-10 border border-border px-2 py-2 print:border-slate-700" />
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rIdx) => (
              <tr key={rIdx} className={rIdx % 2 === 0 ? "bg-card print:bg-white" : "bg-muted/40 print:bg-slate-50"}>
                <td className="border border-border p-1.5 font-semibold print:border-slate-300">
                  <input
                    value={row.time}
                    onChange={(e) => {
                      const copy = [...rows];
                      copy[rIdx].time = e.target.value;
                      setRows(copy);
                    }}
                    className="w-full bg-transparent px-1.5 py-1 text-xs font-semibold text-foreground outline-none focus:bg-primary/10 print:text-slate-800"
                  />
                </td>
                {row.cells.map((cell, cIdx) => (
                  <td key={cIdx} className="border border-border p-1.5 text-center print:border-slate-300">
                    <input
                      value={cell}
                      placeholder="—"
                      onChange={(e) => {
                        const copy = [...rows];
                        copy[rIdx].cells[cIdx] = e.target.value;
                        setRows(copy);
                      }}
                      className="w-full bg-transparent px-1 py-1 text-center text-xs font-medium text-foreground outline-none focus:bg-primary/10 print:text-slate-800"
                    />
                  </td>
                ))}
                <td className="no-print border border-border p-1 text-center print:border-slate-300">
                  <button
                    type="button"
                    disabled={rows.length <= 1}
                    onClick={() =>
                      setRows((prev) => prev.filter((_, i) => i !== rIdx))
                    }
                    className="inline-flex h-7 w-7 items-center justify-center rounded text-muted-foreground hover:text-destructive disabled:opacity-30"
                    aria-label="Remove row"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="no-print space-y-6">
        <AdSlot variant="banner" />
        <SeoContentSection
          toolId="timetable-maker"
          title="How to Make a Printable College or Study Timetable"
          steps={[
            "Enter your timetable heading and batch or exam name.",
            "Click any cell in the Monday–Saturday grid to type your subject, lab, or study block.",
            "Click Add Time Slot for extra periods, then hit Print / Save as PDF.",
          ]}
          faqs={[
            {
              question: "Can I use this for UPSC / GPSC / NEET daily study plans?",
              answer:
                "Yes, replace the subjects with your daily revision slots, mock tests, and breaks, then save as PDF.",
            },
            {
              question: "Will the delete buttons show in the printed PDF?",
              answer:
                "No, all editing buttons are automatically hidden when printing or saving as PDF.",
            },
          ]}
          relatedLinks={[
            { href: "/tools/study-timer", label: "Study Timer" },
            { href: "/tools/attendance-calculator", label: "75% Attendance Calc" },
            { href: "/tools/front-page-maker", label: "Assignment Front Page" },
          ]}
        />
      </div>
    </div>
  );
}
