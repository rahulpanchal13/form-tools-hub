"use client";

import { useState } from "react";
import { NotebookPen, Printer } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type SheetStyle = "cornell" | "two-col";

export default function RevisionSheetMakerPage() {
  const [style, setStyle] = useState<SheetStyle>("cornell");
  const [subject, setSubject] = useState("Engineering Physics");
  const [topic, setTopic] = useState("Wave Optics & Interference");
  const [date, setDate] = useState("2026-12-23");
  const [cues, setCues] = useState(
    "• Coherent Sources\n• Path Difference (Δx)\n• Constructive Condition\n• Destructive Condition\n• Fringe Width (β)"
  );
  const [notes, setNotes] = useState(
    "1. Coherent Sources: Two waves having constant phase difference and same frequency.\n\n2. Constructive Interference (Bright Fringe): Δx = nλ, where n = 0, 1, 2...\n\n3. Destructive Interference (Dark Fringe): Δx = (2n - 1)λ/2\n\n4. Young's Double Slit Fringe Width: β = λD / d\n(D = screen distance, d = slit separation)"
  );
  const [summary, setSummary] = useState(
    "Key Exam Tip: Fringe width β is directly proportional to wavelength λ and screen distance D, and inversely proportional to slit separation d."
  );

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Printable A4 Revision &amp; Cornell Notes Maker
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Build clean Cornell Notes or 2-Column Formula Cheat-Sheets and print or save directly as an A4 PDF before exams.
          </p>
        </div>
        <Button type="button" onClick={() => window.print()}>
          <Printer className="mr-2 h-4 w-4" />
          Print / Save as PDF
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="print:hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <NotebookPen className="h-4 w-4 text-primary" />
              Edit Revision Sheet
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Button
                type="button"
                variant={style === "cornell" ? "default" : "outline"}
                size="sm"
                onClick={() => setStyle("cornell")}
              >
                Cornell Notes
              </Button>
              <Button
                type="button"
                variant={style === "two-col" ? "default" : "outline"}
                size="sm"
                onClick={() => setStyle("two-col")}
              >
                2-Column Cheat Sheet
              </Button>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <Input
                placeholder="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
              <Input
                placeholder="Topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
              <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                {style === "cornell" ? "Cues / Keywords (Left Column)" : "Left Column Formulas"}
              </label>
              <textarea
                rows={4}
                value={cues}
                onChange={(e) => setCues(e.target.value)}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                {style === "cornell" ? "Detailed Notes (Right Column)" : "Right Column Notes"}
              </label>
              <textarea
                rows={6}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                Bottom Summary / Key Takeaway
              </label>
              <textarea
                rows={2}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
            </div>
          </CardContent>
        </Card>

        <div className="rounded-xl border border-border bg-card p-6 text-foreground shadow-sm print:border-none print:bg-white print:p-0 print:text-slate-900 print:shadow-none">
          <div className="border-b-2 border-foreground/80 pb-3 print:border-slate-800">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-lg font-extrabold uppercase tracking-wide">
                {subject || "Subject"}
              </h2>
              <span className="text-xs font-medium text-muted-foreground print:text-slate-600">{date}</span>
            </div>
            <p className="text-sm font-semibold text-foreground/80 print:text-slate-700">{topic || "Topic"}</p>
          </div>

          <div
            className={`mt-4 grid gap-4 border-b border-border pb-4 print:border-slate-300 ${
              style === "cornell" ? "grid-cols-3" : "grid-cols-2"
            }`}
          >
            <div className="border-r border-border pr-3 print:border-slate-300">
              <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground print:text-slate-500">
                {style === "cornell" ? "Cues & Keywords" : "Formulas / Key Terms"}
              </div>
              <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-foreground/90 print:text-slate-800">
                {cues}
              </pre>
            </div>
            <div className={style === "cornell" ? "col-span-2" : ""}>
              <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground print:text-slate-500">
                {style === "cornell" ? "Notes & Derivations" : "Explanation & Examples"}
              </div>
              <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-foreground/90 print:text-slate-800">
                {notes}
              </pre>
            </div>
          </div>

          <div className="mt-3 rounded-lg bg-muted p-3 print:bg-slate-50">
            <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground print:text-slate-500">
              Summary / Exam Tip
            </div>
            <p className="whitespace-pre-wrap text-xs leading-relaxed text-foreground/90 print:text-slate-800">
              {summary}
            </p>
          </div>
        </div>
      </div>

      <div className="print:hidden space-y-6">
        <AdSlot variant="banner" />
        <SeoContentSection
          toolId="revision-sheet-maker"
          title="How to Make Printable Cornell Notes & Revision Sheets"
          steps={[
            "Choose between Cornell Notes (30/70 split) or 2-Column Cheat Sheet layout.",
            "Fill in your Subject, Topic, Key Cues/Formulas, Detailed Notes, and Bottom Summary.",
            "Click Print / Save as PDF to export a crisp A4 revision page for offline study.",
          ]}
          faqs={[
            {
              question: "What is the Cornell Notes method?",
              answer:
                "Cornell Notes divide a page into a narrow left Cues column for keywords/questions, a wide right Notes column, and a bottom Summary box to boost active recall.",
            },
            {
              question: "Does it save cleanly as a PDF without page clutter?",
              answer:
                "Yes, navigation, buttons, and editors are automatically hidden during printing so only your formatted A4 sheet is exported.",
            },
          ]}
          relatedLinks={[
            { href: "/tools/front-page-maker", label: "Assignment Front Page Maker" },
            { href: "/tools/formula-cheatsheet", label: "Formula Cheat Sheet" },
            { href: "/tools/flashcards", label: "Study Flashcards" },
          ]}
        />
      </div>
    </div>
  );
}
