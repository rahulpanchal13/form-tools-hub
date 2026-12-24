"use client";

import { useState } from "react";
import { Check, Copy, Medal, Printer } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function EventDutyLeaveMakerPage() {
  const [studentName, setStudentName] = useState("Sample Student");
  const [rollNo, setRollNo] = useState("230280107045");
  const [course, setCourse] = useState("B.E. Computer Engineering, Sem 5");
  const [hodName, setHodName] = useState("Head of Department / Class Coordinator");
  const [eventName, setEventName] = useState("State-Level Smart India Hackathon Qualifier");
  const [eventDates, setEventDates] = useState("28 Dec 2026 to 29 Dec 2026 (2 Days)");
  const [organizer, setOrganizer] = useState("GTU Innovation & Startup Council");
  const [date, setDate] = useState("23 December 2026");
  const [copied, setCopied] = useState(false);

  const letterText = `To,
The ${hodName},
Department of Computer Engineering

Date: ${date}

Subject: Request for On-Duty (OD) Attendance Exemption for ${eventName}

Respected Sir/Madam,

I am ${studentName} (${course}, Enrollment No. ${rollNo}). I have been selected to represent our college at "${eventName}" organized by ${organizer}, scheduled on ${eventDates}.

I kindly request you to grant me On-Duty (OD) attendance for the lectures and laboratory sessions during the above dates. I will complete all missed class notes and lab assignments promptly upon return, and submit the participation certificate for office records.

Thanking you for your encouragement and support.

Yours sincerely,
${studentName}
Enrollment No.: ${rollNo}
Course: ${course}`;

  const copyLetter = async () => {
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
            Hackathon / NCC / Sports On-Duty (OD) Leave Maker
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Create a formal On-Duty (OD) attendance exemption letter for Hackathons, TechFests, NCC, NSS, or Sports events and print as PDF.
          </p>
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={copyLetter}>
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
              <Medal className="h-4 w-4 text-primary" />
              Event &amp; Student Details (Dummy Sample)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <Input value={studentName} onChange={(e) => setStudentName(e.target.value)} placeholder="Student Name" />
              <Input value={rollNo} onChange={(e) => setRollNo(e.target.value)} placeholder="Enrollment No." />
            </div>
            <Input value={course} onChange={(e) => setCourse(e.target.value)} placeholder="Course & Semester" />
            <Input value={hodName} onChange={(e) => setHodName(e.target.value)} placeholder="HOD / Coordinator" />
            <Input value={eventName} onChange={(e) => setEventName(e.target.value)} placeholder="Event / Tournament / Camp Name" />
            <div className="grid gap-3 sm:grid-cols-2">
              <Input value={eventDates} onChange={(e) => setEventDates(e.target.value)} placeholder="Event Dates" />
              <Input value={date} onChange={(e) => setDate(e.target.value)} placeholder="Letter Date" />
            </div>
            <Input value={organizer} onChange={(e) => setOrganizer(e.target.value)} placeholder="Organizing Body / University" />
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
          toolId="event-duty-leave-maker"
          title="How to Write an On-Duty (OD) Attendance Letter"
          steps={[
            "Enter your Name, Enrollment Number, Course, and HOD / Coordinator title.",
            "Fill in the Event Name (Hackathon, NCC, NSS, Sports), Dates, and Organizing Body.",
            "Click Print / Save PDF to submit a clean hardcopy with your event invite.",
          ]}
          faqs={[
            {
              question: "When should I submit an OD letter?",
              answer:
                "Always submit your OD request at least 2–3 days before the event with the official invitation or registration proof attached.",
            },
            {
              question: "Can I also track my 75% attendance?",
              answer: "Yes, use our 75% Attendance Tracker tool.",
            },
          ]}
          relatedLinks={[
            { href: "/tools/attendance-calculator", label: "75% Attendance Tracker" },
            { href: "/tools/leave-letter-maker", label: "Leave Letter Maker" },
            { href: "/tools/bonafide-letter-maker", label: "Bonafide & TC Letter Maker" },
          ]}
        />
      </div>
    </div>
  );
}
