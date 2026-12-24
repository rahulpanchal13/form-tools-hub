"use client";

import { useState } from "react";
import { ClipboardList, Printer } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function LabReportMakerPage() {
  const [expNo, setExpNo] = useState("Experiment No. 04");
  const [date, setDate] = useState("23-12-2026");
  const [subject, setSubject] = useState("Engineering Physics Lab");
  const [aim, setAim] = useState(
    "To determine the acceleration due to gravity (g) using a Simple Pendulum."
  );
  const [apparatus, setApparatus] = useState(
    "Metallic bob with hook, inextensible cotton thread, clamp stand, stopwatch, meter scale, vernier calipers."
  );
  const [formula, setFormula] = useState("g = 4π² (L / T²) m/s², where L = effective length and T = time period.");
  const [observations, setObservations] = useState(
    "Mean Effective Length L = 1.00 m | Mean Time Period T = 2.006 s | Calculated g = 9.81 m/s²."
  );
  const [resultText, setResultText] = useState(
    "The acceleration due to gravity at the laboratory location was found to be 9.81 m/s² with < 0.5% experimental error."
  );

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Lab Practical Report &amp; Result Sheet Maker
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Format your college practical write-up (Aim, Apparatus, Formula, Observations, Result) and export a clean A4 PDF.
          </p>
        </div>
        <Button type="button" onClick={() => window.print()}>
          <Printer className="mr-2 h-4 w-4" />
          Print / Save PDF
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="print:hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <ClipboardList className="h-4 w-4 text-primary" />
              Practical Details (Dummy Sample)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-3">
              <Input value={expNo} onChange={(e) => setExpNo(e.target.value)} placeholder="Exp No." />
              <Input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject" />
              <Input value={date} onChange={(e) => setDate(e.target.value)} placeholder="Date" />
            </div>
            <textarea
              rows={2}
              value={aim}
              onChange={(e) => setAim(e.target.value)}
              placeholder="Aim"
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            />
            <textarea
              rows={2}
              value={apparatus}
              onChange={(e) => setApparatus(e.target.value)}
              placeholder="Apparatus"
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            />
            <textarea
              rows={2}
              value={formula}
              onChange={(e) => setFormula(e.target.value)}
              placeholder="Formula"
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            />
            <textarea
              rows={2}
              value={observations}
              onChange={(e) => setObservations(e.target.value)}
              placeholder="Observation Summary"
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            />
            <textarea
              rows={2}
              value={resultText}
              onChange={(e) => setResultText(e.target.value)}
              placeholder="Result & Conclusion"
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            />
          </CardContent>
        </Card>

        <div className="space-y-4 rounded-xl border border-border bg-card p-7 text-foreground shadow-sm print:border-none print:bg-white print:p-0 print:text-slate-900 print:shadow-none">
          <div className="flex items-baseline justify-between border-b-2 border-foreground/80 pb-2 print:border-slate-800">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground print:text-slate-500">{subject}</div>
              <h2 className="text-lg font-extrabold">{expNo}</h2>
            </div>
            <div className="text-xs font-medium text-muted-foreground print:text-slate-600">Date: {date}</div>
          </div>

          <div className="space-y-3 text-sm leading-relaxed text-foreground/90 print:text-slate-800">
            <div>
              <span className="text-xs font-bold uppercase text-muted-foreground print:text-slate-600">Aim: </span>
              {aim}
            </div>
            <div>
              <span className="text-xs font-bold uppercase text-muted-foreground print:text-slate-600">Apparatus Required: </span>
              {apparatus}
            </div>
            <div className="rounded-lg bg-muted p-3 font-mono text-xs print:bg-slate-50">
              <span className="font-sans font-bold uppercase text-muted-foreground print:text-slate-600">Formula: </span>
              {formula}
            </div>
            <div>
              <span className="text-xs font-bold uppercase text-muted-foreground print:text-slate-600">Observation Summary: </span>
              {observations}
            </div>
            <div className="border-t border-border pt-2 print:border-slate-200">
              <span className="text-xs font-bold uppercase text-muted-foreground print:text-slate-600">Result &amp; Conclusion: </span>
              {resultText}
            </div>
          </div>
        </div>
      </div>

      <div className="print:hidden space-y-6">
        <AdSlot variant="banner" />
        <SeoContentSection
          toolId="lab-report-maker"
          title="How to Create a Clean Lab Practical Report PDF"
          steps={[
            "Enter your Experiment Number, Subject, and Date.",
            "Fill in Aim, Apparatus, Formula, Observation Summary, and Result.",
            "Click Print / Save PDF to export a neat A4 sheet for your lab file.",
          ]}
          faqs={[
            {
              question: "Can I pair this with an Observation Table?",
              answer:
                "Yes, use our Lab Observation Table & Slope Calculator for X-Y readings and slope calculations.",
            },
            {
              question: "Does it hide the editor buttons when printing?",
              answer: "Yes, only the formatted A4 lab sheet is printed or saved as PDF.",
            },
          ]}
          relatedLinks={[
            { href: "/tools/lab-observation-table", label: "Lab Observation & Slope" },
            { href: "/tools/lab-error-calculator", label: "Lab Error & Sig-Fig Calc" },
            { href: "/tools/front-page-maker", label: "Assignment Front Page Maker" },
          ]}
        />
      </div>
    </div>
  );
}
