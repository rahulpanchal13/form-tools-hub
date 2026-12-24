"use client";

import { useMemo, useState } from "react";
import { Check, Copy, FileSignature, Printer } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type LetterType = "medical" | "event" | "bonafide";

export default function LeaveLetterMakerPage() {
  const [letterType, setLetterType] = useState<LetterType>("medical");
  const [studentName, setStudentName] = useState("XYZ");
  const [rollNo, setRollNo] = useState("0123456789");
  const [courseClass, setCourseClass] = useState("Semester 3, Computer Science");
  const [collegeName, setCollegeName] = useState("Your College / School Name");
  const [city, setCity] = useState("Your City");
  const [recipient, setRecipient] = useState("The Principal / HOD");
  const [fromDate, setFromDate] = useState("DD-MM-YYYY");
  const [toDate, setToDate] = useState("DD-MM-YYYY");
  const [purpose, setPurpose] = useState("Scholarship / Passport Application");
  const [copied, setCopied] = useState(false);

  const letterText = useMemo(() => {
    const header = `To,\n${recipient},\n${collegeName},\n${city}.\n\nDate: ${fromDate}\n\n`;

    if (letterType === "bonafide") {
      return (
        header +
        `Subject: Request for Bonafide Certificate\n\nRespected Sir/Madam,\n\nI am ${studentName}, a bonafide student of ${courseClass} (Enrollment/Roll No: ${rollNo}) at your esteemed institution.\n\nI kindly request you to issue me a Bonafide Certificate for the purpose of ${purpose}. I have attached a copy of my college ID card for your reference.\n\nThanking you.\n\nYours sincerely,\n${studentName}\nRoll No: ${rollNo}\n${courseClass}`
      );
    }

    if (letterType === "event") {
      return (
        header +
        `Subject: Application for Leave to Attend Academic Event / Exam\n\nRespected Sir/Madam,\n\nI am ${studentName}, studying in ${courseClass} (Enrollment/Roll No: ${rollNo}). I am writing to request leave from ${fromDate} to ${toDate} as I will be participating in ${purpose}.\n\nI assure you that I will complete all missed assignments and class notes promptly. Kindly grant me permission and attendance consideration for the mentioned dates.\n\nThanking you.\n\nYours sincerely,\n${studentName}\nRoll No: ${rollNo}\n${courseClass}`
      );
    }

    return (
      header +
      `Subject: Application for Medical Leave\n\nRespected Sir/Madam,\n\nI am ${studentName}, a student of ${courseClass} (Enrollment/Roll No: ${rollNo}). I am unable to attend classes from ${fromDate} to ${toDate} due to ill health and doctor's advice to take rest.\n\nKindly grant me medical leave for the above-mentioned period. I will cover all missed coursework once I resume classes.\n\nThanking you.\n\nYours sincerely,\n${studentName}\nRoll No: ${rollNo}\n${courseClass}`
    );
  }, [
    letterType,
    studentName,
    rollNo,
    courseClass,
    collegeName,
    city,
    recipient,
    fromDate,
    toDate,
    purpose,
  ]);

  async function copyLetter() {
    await navigator.clipboard.writeText(letterText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            College Leave &amp; Bonafide Request Letter Generator
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Generate a formal Medical Leave, Event Leave, or Bonafide Certificate
            application — copy text or print as PDF in 1 click.
          </p>
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={copyLetter}>
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy Letter
              </>
            )}
          </Button>
          <Button type="button" onClick={() => window.print()}>
            <Printer className="h-4 w-4" />
            Print / PDF
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="no-print">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <FileSignature className="h-4 w-4 text-primary" />
              Letter Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "medical", label: "Medical Leave" },
                  { id: "event", label: "Exam / Event Leave" },
                  { id: "bonafide", label: "Bonafide Request" },
                ] as const
              ).map((t) => (
                <Button
                  key={t.id}
                  type="button"
                  size="sm"
                  variant={letterType === t.id ? "default" : "outline"}
                  onClick={() => setLetterType(t.id)}
                >
                  {t.label}
                </Button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Student Name</Label>
                <Input
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <Label>Enrollment / Roll No.</Label>
                <Input
                  value={rollNo}
                  onChange={(e) => setRollNo(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label>Class / Semester / Branch</Label>
              <Input
                value={courseClass}
                onChange={(e) => setCourseClass(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Recipient</Label>
                <Input
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <Label>City</Label>
                <Input value={city} onChange={(e) => setCity(e.target.value)} />
              </div>
            </div>

            <div className="space-y-1">
              <Label>College / School Name</Label>
              <Input
                value={collegeName}
                onChange={(e) => setCollegeName(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>From / Letter Date</Label>
                <Input
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                />
              </div>
              {letterType !== "bonafide" && (
                <div className="space-y-1">
                  <Label>To Date</Label>
                  <Input
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                  />
                </div>
              )}
            </div>

            {letterType !== "medical" && (
              <div className="space-y-1">
                <Label>
                  {letterType === "bonafide"
                    ? "Purpose (e.g. Scholarship / Passport)"
                    : "Event / Exam Name"}
                </Label>
                <Input
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                />
              </div>
            )}
          </CardContent>
        </Card>

        <div className="rounded-xl border border-border bg-card p-6 text-foreground shadow-sm print:border-0 print:bg-white print:p-0 print:text-slate-900 print:shadow-none sm:p-8">
          <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-foreground/90 print:text-slate-800">
            {letterText}
          </pre>
        </div>
      </div>

      <div className="no-print space-y-6">
        <AdSlot variant="banner" />
        <SeoContentSection
          toolId="leave-letter-maker"
          title="How to Generate a College Leave or Bonafide Request Letter"
          steps={[
            "Choose Medical Leave, Exam/Event Leave, or Bonafide Request.",
            "Enter your Name, Roll Number, Class/Semester, College Name, and Dates.",
            "Click Copy Letter to paste in an email/WhatsApp, or Print / PDF for hardcopy submission.",
          ]}
          faqs={[
            {
              question: "Can I edit the letter for school or college?",
              answer:
                "Yes, change Recipient to The Principal or Class Teacher and customize the fields anytime.",
            },
            {
              question: "Is any personal data stored?",
              answer:
                "No, everything runs locally in your browser.",
            },
          ]}
          relatedLinks={[
            { href: "/tools/front-page-maker", label: "Assignment Front Page" },
            { href: "/tools/attendance-calculator", label: "75% Attendance Calc" },
            { href: "/tools/resume-builder", label: "Student Resume Builder" },
          ]}
        />
      </div>
    </div>
  );
}
