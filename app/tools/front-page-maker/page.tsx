"use client";

import { useState } from "react";
import { Printer, FileText } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type DocKind = "ASSIGNMENT" | "LAB PRACTICAL FILE" | "PROJECT REPORT";

export default function FrontPageMakerPage() {
  const [docKind, setDocKind] = useState<DocKind>("ASSIGNMENT");
  const [form, setForm] = useState({
    university: "Your University Name",
    college: "Your College / Institute Name",
    department: "Department of Computer Science",
    subjectName: "Subject Name",
    subjectCode: "SUB101",
    topicTitle: "Assignment – 1: Topic Title",
    studentName: "XYZ",
    enrollmentNo: "0123456789",
    semester: "Semester 1",
    academicYear: "2026 – 2027",
    submittedTo: "Prof. ABC",
    submissionDate: "DD-MM-YYYY",
  });

  function update(key: keyof typeof form, val: string) {
    setForm((prev) => ({ ...prev, [key]: val }));
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            College Assignment &amp; Practical Front Page Maker
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Generate a clean, bordered A4 cover page for assignments, practical lab
            files, and college projects — print or save as PDF instantly.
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
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Front Page Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-1.5">
              <Label>Document Type</Label>
              <div className="flex flex-wrap gap-2">
                {(
                  ["ASSIGNMENT", "LAB PRACTICAL FILE", "PROJECT REPORT"] as DocKind[]
                ).map((kind) => (
                  <Button
                    key={kind}
                    type="button"
                    size="sm"
                    variant={docKind === kind ? "default" : "outline"}
                    onClick={() => setDocKind(kind)}
                  >
                    {kind}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <Label>University / Board Name</Label>
              <Input
                value={form.university}
                onChange={(e) => update("university", e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <Label>College / Institute Name</Label>
              <Input
                value={form.college}
                onChange={(e) => update("college", e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <Label>Department / Branch</Label>
              <Input
                value={form.department}
                onChange={(e) => update("department", e.target.value)}
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2 space-y-1">
                <Label>Subject Name</Label>
                <Input
                  value={form.subjectName}
                  onChange={(e) => update("subjectName", e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <Label>Subject Code</Label>
                <Input
                  value={form.subjectCode}
                  onChange={(e) => update("subjectCode", e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label>Assignment / Practical Title</Label>
              <Input
                value={form.topicTitle}
                onChange={(e) => update("topicTitle", e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Student Name</Label>
                <Input
                  value={form.studentName}
                  onChange={(e) => update("studentName", e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <Label>Enrollment / Roll No.</Label>
                <Input
                  value={form.enrollmentNo}
                  onChange={(e) => update("enrollmentNo", e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Semester / Class</Label>
                <Input
                  value={form.semester}
                  onChange={(e) => update("semester", e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <Label>Academic Year</Label>
                <Input
                  value={form.academicYear}
                  onChange={(e) => update("academicYear", e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Submitted To (Faculty)</Label>
                <Input
                  value={form.submittedTo}
                  onChange={(e) => update("submittedTo", e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <Label>Submission Date</Label>
                <Input
                  value={form.submissionDate}
                  onChange={(e) => update("submissionDate", e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Live Printable A4 Preview */}
        <div className="rounded-xl border border-border bg-card p-4 text-foreground shadow-sm print:border-0 print:bg-white print:p-0 print:text-slate-900 print:shadow-none">
          <div className="flex min-h-[640px] flex-col justify-between border-4 border-double border-foreground/70 p-6 print:border-slate-800 sm:p-8">
            <div className="space-y-2 text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground print:text-slate-600">
                {form.university || "University Name"}
              </p>
              <h2 className="text-xl font-extrabold uppercase tracking-wide text-foreground print:text-slate-900 sm:text-2xl">
                {form.college || "College Name"}
              </h2>
              <p className="text-sm font-semibold text-foreground/80 print:text-slate-700">
                {form.department || "Department"}
              </p>
            </div>

            <div className="my-8 space-y-4 text-center">
              <div className="inline-block border-y-2 border-foreground/70 px-6 py-2 print:border-slate-800">
                <span className="text-lg font-extrabold tracking-widest text-foreground print:text-slate-900 sm:text-xl">
                  {docKind}
                </span>
              </div>
              <div className="space-y-1 pt-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground print:text-slate-500">
                  Subject
                </p>
                <p className="text-lg font-bold text-foreground print:text-slate-900">
                  {form.subjectName}
                  {form.subjectCode ? ` (${form.subjectCode})` : ""}
                </p>
              </div>
              {form.topicTitle && (
                <p className="mx-auto max-w-md rounded-md bg-muted px-4 py-2 text-sm font-medium text-foreground/90 print:bg-slate-100 print:text-slate-800">
                  {form.topicTitle}
                </p>
              )}
            </div>

            <div className="space-y-6 border-t border-border pt-5 text-sm print:border-slate-300">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground print:text-slate-500">
                    Submitted By
                  </p>
                  <p className="font-bold text-foreground print:text-slate-900">{form.studentName}</p>
                  <p className="text-foreground/80 print:text-slate-700">
                    Enrollment: <span className="font-semibold">{form.enrollmentNo}</span>
                  </p>
                  <p className="text-foreground/80 print:text-slate-700">{form.semester}</p>
                </div>
                <div className="space-y-1 text-right">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground print:text-slate-500">
                    Submitted To
                  </p>
                  <p className="font-bold text-foreground print:text-slate-900">{form.submittedTo}</p>
                  <p className="text-foreground/80 print:text-slate-700">Academic Year: {form.academicYear}</p>
                  <p className="text-foreground/80 print:text-slate-700">Date: {form.submissionDate}</p>
                </div>
              </div>

              <div className="flex items-end justify-between pt-8 text-xs font-semibold text-muted-foreground print:text-slate-600">
                <span className="border-t border-border px-4 pt-1 print:border-slate-400">
                  Student Signature
                </span>
                <span className="border-t border-border px-4 pt-1 print:border-slate-400">
                  Faculty Signature
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="no-print space-y-6">
        <AdSlot variant="banner" />
        <SeoContentSection
          toolId="front-page-maker"
          title="How to Create an Assignment or Practical Front Page PDF"
          steps={[
            "Select Assignment, Lab Practical File, or Project Report.",
            "Fill in your University, College, Subject Name/Code, Student Name, and Enrollment Number.",
            "Click Print / Save as PDF to save a clean, bordered A4 cover page.",
          ]}
          faqs={[
            {
              question: "Is there any watermark on the generated PDF?",
              answer:
                "No, FormSeva Hub never adds any branding or watermark to your college front page.",
            },
            {
              question: "How do I save it as a PDF file on mobile or PC?",
              answer:
                "Click Print / Save as PDF and choose Save as PDF as the printer destination.",
            },
          ]}
          relatedLinks={[
            { href: "/tools/biodata-maker", label: "Biodata PDF Maker" },
            { href: "/tools/pdf-merger", label: "PDF Merger" },
            { href: "/tools/self-attest-pdf", label: "Self-Attested & Watermark" },
          ]}
        />
      </div>
    </div>
  );
}
