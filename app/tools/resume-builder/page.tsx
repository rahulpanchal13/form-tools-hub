"use client";

import { useState } from "react";
import { Briefcase, Printer } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ResumeBuilderPage() {
  const [form, setForm] = useState({
    fullName: "XYZ",
    headline: "Final Year Engineering Student • Aspiring Software Developer",
    phone: "0123456789",
    email: "xyz@example.com",
    location: "Your City, State",
    links: "github.com/xyz • linkedin.com/in/xyz",
    summary:
      "Motivated undergraduate student with strong problem-solving skills in Web Development, Data Structures, and SQL. Seeking an entry-level software engineering or internship role.",
    education:
      "B.E. / B.Tech in Computer Science — Your University Name (2023 – 2027) | CGPA: 8.2/10\nClass XII (Science) — Your School Name (2023) | 84%",
    skills:
      "Languages: C++, JavaScript, TypeScript, Python, SQL\nFrameworks & Tools: React, Next.js, Node.js, Git, Tailwind CSS",
    projects:
      "1. Student Document Utility Hub — Built a responsive web app using Next.js & Canvas API for image/PDF processing.\n2. Attendance & Grade Tracker — Designed a local-first tracker with automated CGPA predictions.",
    achievements:
      "• Solved 250+ coding problems on competitive programming platforms.\n• Participated in State-Level Hackathon 2026.",
  });

  function update(key: keyof typeof form, val: string) {
    setForm((prev) => ({ ...prev, [key]: val }));
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            ATS-Friendly Student Resume / CV PDF Builder
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Create a crisp, 1-page ATS-friendly fresher resume for campus placements
            and internships — print or save as PDF with zero watermarks.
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
            <CardTitle className="flex items-center gap-2 text-base">
              <Briefcase className="h-4 w-4 text-primary" />
              Resume Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Full Name</Label>
                <Input
                  value={form.fullName}
                  onChange={(e) => update("fullName", e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <Label>Phone</Label>
                <Input
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label>Role / Headline</Label>
              <Input
                value={form.headline}
                onChange={(e) => update("headline", e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Email</Label>
                <Input
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <Label>City, State</Label>
                <Input
                  value={form.location}
                  onChange={(e) => update("location", e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label>GitHub / LinkedIn / Portfolio</Label>
              <Input
                value={form.links}
                onChange={(e) => update("links", e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <Label>Career Summary</Label>
              <Textarea
                rows={2}
                value={form.summary}
                onChange={(e) => update("summary", e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <Label>Education</Label>
              <Textarea
                rows={3}
                value={form.education}
                onChange={(e) => update("education", e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <Label>Technical Skills</Label>
              <Textarea
                rows={2}
                value={form.skills}
                onChange={(e) => update("skills", e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <Label>Projects / Internships</Label>
              <Textarea
                rows={3}
                value={form.projects}
                onChange={(e) => update("projects", e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <Label>Achievements &amp; Certifications</Label>
              <Textarea
                rows={2}
                value={form.achievements}
                onChange={(e) => update("achievements", e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Live Printable ATS Resume Preview */}
        <div className="rounded-xl border border-border bg-card p-6 text-foreground shadow-sm print:border-0 print:bg-white print:p-0 print:text-slate-900 print:shadow-none sm:p-8">
          <div className="border-b-2 border-foreground/80 pb-3 text-center print:border-slate-900">
            <h2 className="text-2xl font-extrabold uppercase tracking-wide text-foreground print:text-slate-900">
              {form.fullName}
            </h2>
            {form.headline && (
              <p className="mt-0.5 text-xs font-semibold text-foreground/80 print:text-slate-700">
                {form.headline}
              </p>
            )}
            <p className="mt-1.5 text-[11px] text-muted-foreground print:text-slate-600">
              {form.phone} • {form.email} • {form.location}
            </p>
            {form.links && (
              <p className="text-[11px] font-medium text-foreground/80 print:text-slate-700">{form.links}</p>
            )}
          </div>

          <div className="mt-4 space-y-4 text-xs leading-relaxed">
            {form.summary && (
              <section>
                <h3 className="border-b border-border pb-0.5 text-[11px] font-extrabold uppercase tracking-wider text-foreground print:border-slate-300 print:text-slate-800">
                  Summary
                </h3>
                <p className="mt-1 text-foreground/80 print:text-slate-700">{form.summary}</p>
              </section>
            )}

            {form.education && (
              <section>
                <h3 className="border-b border-border pb-0.5 text-[11px] font-extrabold uppercase tracking-wider text-foreground print:border-slate-300 print:text-slate-800">
                  Education
                </h3>
                <p className="mt-1 whitespace-pre-line text-foreground/80 print:text-slate-700">
                  {form.education}
                </p>
              </section>
            )}

            {form.skills && (
              <section>
                <h3 className="border-b border-border pb-0.5 text-[11px] font-extrabold uppercase tracking-wider text-foreground print:border-slate-300 print:text-slate-800">
                  Technical Skills
                </h3>
                <p className="mt-1 whitespace-pre-line text-foreground/80 print:text-slate-700">
                  {form.skills}
                </p>
              </section>
            )}

            {form.projects && (
              <section>
                <h3 className="border-b border-border pb-0.5 text-[11px] font-extrabold uppercase tracking-wider text-foreground print:border-slate-300 print:text-slate-800">
                  Projects &amp; Experience
                </h3>
                <p className="mt-1 whitespace-pre-line text-foreground/80 print:text-slate-700">
                  {form.projects}
                </p>
              </section>
            )}

            {form.achievements && (
              <section>
                <h3 className="border-b border-border pb-0.5 text-[11px] font-extrabold uppercase tracking-wider text-foreground print:border-slate-300 print:text-slate-800">
                  Achievements &amp; Certifications
                </h3>
                <p className="mt-1 whitespace-pre-line text-foreground/80 print:text-slate-700">
                  {form.achievements}
                </p>
              </section>
            )}
          </div>
        </div>
      </div>

      <div className="no-print space-y-6">
        <AdSlot variant="banner" />
        <SeoContentSection
          toolId="resume-builder"
          title="How to Build an ATS-Friendly Fresher Resume PDF"
          steps={[
            "Fill in your contact details, Education, Technical Skills, and Projects on the left.",
            "Preview your single-column ATS-friendly resume live on the right.",
            "Click Print / Save as PDF to export a clean, text-selectable PDF for campus placements.",
          ]}
          faqs={[
            {
              question: "Why is a single-column resume better for ATS?",
              answer:
                "Applicant Tracking Systems (ATS) parse single-column text resumes accurately without scrambling skills or dates.",
            },
            {
              question: "Is my resume data saved on any server?",
              answer:
                "No, everything runs locally in your browser.",
            },
          ]}
          relatedLinks={[
            { href: "/tools/biodata-maker", label: "Biodata PDF Maker" },
            { href: "/tools/front-page-maker", label: "Assignment Front Page" },
            { href: "/tools/sgpa-calculator", label: "SGPA to CGPA Calc" },
          ]}
        />
      </div>
    </div>
  );
}
