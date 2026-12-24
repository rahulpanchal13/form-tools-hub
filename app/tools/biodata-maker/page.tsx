"use client";

import { useState } from "react";
import { Printer } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function BiodataMakerPage() {
  const [data, setData] = useState({
    fullName: "XYZ",
    dob: "01-01-2000",
    gender: "Male",
    phone: "0123456789",
    email: "xyz@example.com",
    address: "Your City, State",
    education: "B.E. / B.Tech — 8.4 CGPA (2023)",
    skills: "MS Office, Typing, Tally, Basic Accounting",
    languages: "English, Hindi, Gujarati",
    objective:
      "Seeking a responsible position where I can apply my administrative, technical, and communication skills effectively.",
  });

  function update(key: keyof typeof data, val: string) {
    setData((prev) => ({ ...prev, [key]: val }));
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Instant Biodata / Resume PDF Maker
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Fill your details and click Print / Save as PDF for a clean 1-page biodata.
          </p>
        </div>
        <Button type="button" size="lg" onClick={() => window.print()}>
          <Printer className="h-4 w-4" />
          Print / Save as PDF
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="no-print">
          <CardHeader>
            <CardTitle>Enter Your Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {(
              [
                ["fullName", "Full Name"],
                ["dob", "Date of Birth"],
                ["gender", "Gender"],
                ["phone", "Mobile Number"],
                ["email", "Email ID"],
                ["address", "City / Address"],
                ["languages", "Languages Known"],
              ] as const
            ).map(([key, label]) => (
              <div key={key} className="space-y-1">
                <Label>{label}</Label>
                <Input
                  type="text"
                  value={data[key]}
                  onChange={(e) => update(key, e.target.value)}
                />
              </div>
            ))}
            <div className="space-y-1">
              <Label>Education Qualification</Label>
              <Textarea
                rows={2}
                value={data.education}
                onChange={(e) => update("education", e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label>Skills / Experience</Label>
              <Textarea
                rows={2}
                value={data.skills}
                onChange={(e) => update("skills", e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label>Career Objective</Label>
              <Textarea
                rows={2}
                value={data.objective}
                onChange={(e) => update("objective", e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Printable A4 Sheet (adapts to theme on screen, crisp white on print) */}
        <div className="rounded-xl border border-border bg-card p-8 text-foreground shadow-xs print:border-0 print:bg-white print:p-0 print:text-slate-900 print:shadow-none">
          <div className="border-b-2 border-foreground/80 pb-4 print:border-slate-900">
            <h2 className="text-2xl font-bold uppercase tracking-wide text-foreground print:text-slate-900">
              {data.fullName}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground print:text-slate-600">
              {data.phone} • {data.email} • {data.address}
            </p>
          </div>

          <div className="mt-5 space-y-4 text-sm text-foreground/90 print:text-slate-800">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-primary print:text-blue-700">
                Career Objective
              </h3>
              <p className="mt-1 leading-relaxed">{data.objective}</p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-primary print:text-blue-700">
                Personal Details
              </h3>
              <div className="mt-1.5 grid grid-cols-2 gap-y-1 text-sm">
                <span className="font-semibold">Date of Birth:</span>
                <span>{data.dob}</span>
                <span className="font-semibold">Gender:</span>
                <span>{data.gender}</span>
                <span className="font-semibold">Languages:</span>
                <span>{data.languages}</span>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-primary print:text-blue-700">
                Education Qualification
              </h3>
              <p className="mt-1 leading-relaxed">{data.education}</p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-primary print:text-blue-700">
                Key Skills
              </h3>
              <p className="mt-1 leading-relaxed">{data.skills}</p>
            </div>

            <div className="pt-8 text-xs text-muted-foreground print:text-slate-500">
              I hereby declare that the information furnished above is true to the best of
              my knowledge.
            </div>
          </div>
        </div>
      </div>

      <div className="no-print">
        <AdSlot variant="banner" />
        <SeoContentSection
          toolId="biodata-maker"
          title="How to Create a Clean 1-Page Biodata PDF"
          steps={[
            "Fill in your personal details, education, skills, and career objective in the left form.",
            "Watch the live A4 biodata preview update on the right.",
            "Click 'Print / Save as PDF' at the top right and select 'Save as PDF' as the destination.",
          ]}
          faqs={[
            {
              question: "Is my personal data saved anywhere?",
              answer:
                "No. Everything stays in your browser tab only and is cleared when you close the page.",
            },
            {
              question: "How do I save it as a PDF on mobile or PC?",
              answer:
                "Click 'Print / Save as PDF' and choose 'Save as PDF' in your browser's print dialog.",
            },
          ]}
          relatedLinks={[
            { href: "/tools/photo-resizer", label: "Photo & Sign Resizer" },
            { href: "/tools/pdf-merger", label: "PDF Merger" },
            { href: "/tools/percentage-cgpa", label: "Percentage & CGPA Calc" },
          ]}
        />
      </div>
    </div>
  );
}
