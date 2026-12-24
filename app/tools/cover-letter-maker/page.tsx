"use client";

import { useState } from "react";
import { Check, Copy, FileText, Printer } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function CoverLetterMakerPage() {
  const [senderName, setSenderName] = useState("Sample Student");
  const [senderEmail, setSenderEmail] = useState("student@example.com");
  const [senderPhone, setSenderPhone] = useState("+91 98765 43210");
  const [college, setCollege] = useState("B.E. Computer Engineering, Semester 6");
  const [recipient, setRecipient] = useState("Hiring Manager");
  const [company, setCompany] = useState("ABC Tech Solutions");
  const [role, setRole] = useState("Software Development Intern");
  const [skills, setSkills] = useState(
    "TypeScript, React, Next.js, SQL, and building responsive web applications"
  );
  const [date, setDate] = useState("23 December 2026");
  const [copied, setCopied] = useState(false);

  const letterText = `${senderName}
${college}
${senderEmail} | ${senderPhone}

Date: ${date}

To,
${recipient}
${company}

Subject: Application for ${role}

Dear ${recipient},

I am writing to express my strong interest in the ${role} position at ${company}. Currently pursuing ${college}, I am eager to apply my academic foundation and practical project experience to contribute effectively to your team.

Through my coursework and personal projects, I have developed hands-on proficiency in ${skills}. I enjoy solving real-world problems cleanly, collaborating with teammates, and learning new tools quickly.

I would welcome the opportunity to discuss how my skills and enthusiasm align with the goals of ${company}. Thank you for considering my application.

Sincerely,
${senderName}`;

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
            Internship &amp; Scholarship Cover Letter Maker
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Create a crisp 1-page Cover Letter for college internships, fresher roles, or scholarships. Print as PDF or copy text in one click.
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
              <FileText className="h-4 w-4 text-primary" />
              Enter Details (Dummy Sample)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <Input
                placeholder="Your Full Name"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
              />
              <Input
                placeholder="Date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Input
                placeholder="Email"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
              />
              <Input
                placeholder="Phone"
                value={senderPhone}
                onChange={(e) => setSenderPhone(e.target.value)}
              />
            </div>
            <Input
              placeholder="Degree / College / Semester"
              value={college}
              onChange={(e) => setCollege(e.target.value)}
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <Input
                placeholder="Recipient Title"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
              />
              <Input
                placeholder="Company / Organization"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>
            <Input
              placeholder="Role / Scholarship Name"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            />
            <textarea
              rows={3}
              placeholder="Key Skills & Strengths"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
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
          toolId="cover-letter-maker"
          title="How to Create an Internship or Scholarship Cover Letter"
          steps={[
            "Replace the dummy sample details with your Name, Course/Semester, and Contact Info.",
            "Enter the Company or Scholarship Committee name, Role, and your top skills.",
            "Click Copy Text for email applications or Print / Save PDF for formal uploads.",
          ]}
          faqs={[
            {
              question: "How long should a student cover letter be?",
              answer:
                "Keep it concise—around 150 to 250 words on a single A4 page, highlighting your degree, key skills, and interest in the role.",
            },
            {
              question: "Is my personal data uploaded anywhere?",
              answer:
                "No, the cover letter is generated 100% locally in your browser.",
            },
          ]}
          relatedLinks={[
            { href: "/tools/resume-builder", label: "Resume / Biodata Builder" },
            { href: "/tools/leave-letter-maker", label: "Leave Letter Maker" },
            { href: "/tools/stipend-calculator", label: "Internship Stipend Calc" },
          ]}
        />
      </div>
    </div>
  );
}
