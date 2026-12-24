"use client";

import { useState } from "react";
import { Check, Copy, FileCheck2, Printer } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type CertificateType = "Bonafide Certificate" | "Fee Structure Certificate" | "Transfer Certificate (TC)";

export default function BonafideLetterMakerPage() {
  const [certType, setCertType] = useState<CertificateType>("Bonafide Certificate");
  const [studentName, setStudentName] = useState("Sample Student");
  const [rollNo, setRollNo] = useState("230280107045");
  const [course, setCourse] = useState("B.E. Computer Engineering, Semester 5");
  const [institute, setInstitute] = useState("L.D. College of Engineering");
  const [purpose, setPurpose] = useState("MYSY / Digital Gujarat Scholarship Verification");
  const [date, setDate] = useState("23 December 2026");
  const [copied, setCopied] = useState(false);

  const letterText = `To,
The Principal / Head of Department,
${institute}

Date: ${date}

Subject: Request for ${certType}

Respected Sir/Madam,

I am ${studentName}, a bonafide student of ${course} at ${institute}, bearing Enrollment / Roll No. ${rollNo}.

I kindly request you to issue my ${certType} as soon as possible, as I need to submit it for ${purpose}.

I shall be highly obliged for your kind support and prompt action.

Thanking you,

Yours obediently,
${studentName}
Enrollment / Roll No.: ${rollNo}
Course: ${course}`;

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(letterText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Bonafide / TC / Fee Structure Letter Maker
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Create a formal college or school application for Bonafide Certificate, Fee Structure, or Transfer Certificate (TC) and save as PDF.
          </p>
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={copyText}>
            {copied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
            {copied ? "Copied" : "Copy Text"}
          </Button>
          <Button type="button" onClick={() => window.print()}>
            <Printer className="mr-2 h-4 w-4" />
            Print / Save PDF
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="print:hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <FileCheck2 className="h-4 w-4 text-primary" />
              Application Details (Dummy Sample)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  "Bonafide Certificate",
                  "Fee Structure Certificate",
                  "Transfer Certificate (TC)",
                ] as CertificateType[]
              ).map((t) => (
                <Button
                  key={t}
                  type="button"
                  size="sm"
                  variant={certType === t ? "default" : "outline"}
                  onClick={() => setCertType(t)}
                >
                  {t}
                </Button>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <Input
                placeholder="Student Full Name"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
              />
              <Input
                placeholder="Enrollment / Roll No."
                value={rollNo}
                onChange={(e) => setRollNo(e.target.value)}
              />
            </div>

            <Input
              placeholder="Course / Branch / Semester"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
            />
            <Input
              placeholder="College / School Name"
              value={institute}
              onChange={(e) => setInstitute(e.target.value)}
            />
            <Input
              placeholder="Purpose (Scholarship, Bus Pass, Bank Loan, Passport)"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
            />
            <Input
              placeholder="Date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </CardContent>
        </Card>

        <div className="rounded-xl border border-border bg-card p-7 text-foreground shadow-sm print:border-none print:bg-white print:p-0 print:text-slate-900 print:shadow-none">
          <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-foreground/90 print:text-slate-800">
            {letterText}
          </pre>
        </div>
      </div>

      <div className="print:hidden space-y-6">
        <AdSlot variant="banner" />
        <SeoContentSection
          toolId="bonafide-letter-maker"
          title="How to Write a Bonafide or TC Application Letter"
          steps={[
            "Select the certificate type: Bonafide Certificate, Fee Structure Certificate, or Transfer Certificate (TC).",
            "Enter your Name, Enrollment/Roll Number, Course, Institute, and Purpose (Scholarship, Bus Pass, Education Loan, etc.).",
            "Click Print / Save PDF to print a clean A4 application for your college office.",
          ]}
          faqs={[
            {
              question: "Where is a Bonafide Certificate required?",
              answer:
                "It is commonly required for MYSY / Digital Gujarat scholarships, student bus/train passes, education loans, and passport applications.",
            },
            {
              question: "Is any student information stored on a server?",
              answer:
                "No, everything runs locally in your browser with zero server upload.",
            },
          ]}
          relatedLinks={[
            { href: "/tools/leave-letter-maker", label: "Leave Letter Maker" },
            { href: "/tools/cover-letter-maker", label: "Internship Cover Letter" },
            { href: "/tools/scholarship-eligibility", label: "Scholarship Eligibility" },
          ]}
        />
      </div>
    </div>
  );
}
