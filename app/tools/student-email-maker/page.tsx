"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type TemplateId = "internship" | "lor" | "extension" | "receipt";

export default function StudentEmailMakerPage() {
  const [template, setTemplate] = useState<TemplateId>("internship");
  const [studentName, setStudentName] = useState("Sample Student");
  const [rollNo, setRollNo] = useState("230280107045");
  const [course, setCourse] = useState("B.E. Computer Engineering, Sem 6");
  const [recipientName, setRecipientName] = useState("Prof. R. K. Sharma");
  const [orgName, setOrgName] = useState("ABC Tech Solutions");
  const [extraDetail, setExtraDetail] = useState("Summer Software Development Internship (May–July 2027)");
  const [copied, setCopied] = useState(false);

  const { subject, body } = useMemo(() => {
    if (template === "internship") {
      return {
        subject: `Application for ${extraDetail} — ${studentName}`,
        body: `Dear ${recipientName},

I hope this email finds you well. I am ${studentName}, currently pursuing ${course}. I am writing to express my keen interest in ${extraDetail} at ${orgName}.

I have hands-on academic project experience in web development, data structures, and problem solving, and I would love the opportunity to contribute to your team while learning in a real-world environment.

Please find my resume attached for your review. Thank you for your time and consideration.

Warm regards,
${studentName}
Enrollment No.: ${rollNo}`,
      };
    }
    if (template === "lor") {
      return {
        subject: `Request for Letter of Recommendation (LOR) — ${studentName} (${rollNo})`,
        body: `Respected ${recipientName},

I hope you are doing well. I am ${studentName} (${course}, Enrollment No. ${rollNo}). Having completed your course and project guidance, I am applying for ${extraDetail} and kindly request a Letter of Recommendation from you.

To make it convenient, I have attached my updated CV, academic transcript, and submission deadline details. Please let me know if you need any additional information.

Thank you very much for your mentorship and support.

Sincerely,
${studentName}
Enrollment No.: ${rollNo}`,
      };
    }
    if (template === "extension") {
      return {
        subject: `Request for Brief Extension on ${extraDetail} — ${studentName}`,
        body: `Respected ${recipientName},

I am ${studentName} from ${course} (Enrollment No. ${rollNo}). I am writing to respectfully request a short extension of 2 days for submitting ${extraDetail}.

Due to an unavoidable medical/academic scheduling conflict, I need a little extra time to ensure my submission meets the expected quality. I assure you I will submit the complete work promptly.

Thank you for your understanding.

Regards,
${studentName}
Enrollment No.: ${rollNo}`,
      };
    }
    return {
      subject: `Request for Official Fee Receipt / Bonafide — ${studentName} (${rollNo})`,
      body: `Respected Sir/Madam (${recipientName}),

I am ${studentName}, a student of ${course} (Enrollment No. ${rollNo}). I kindly request you to issue my ${extraDetail} for scholarship/bank verification purposes.

Please let me know when I may collect it from the accounts/academic office.

Thanking you,
${studentName}
Enrollment No.: ${rollNo}`,
    };
  }, [template, studentName, rollNo, course, recipientName, orgName, extraDetail]);

  const copyAll = async () => {
    try {
      await navigator.clipboard.writeText(`Subject: ${subject}\n\n${body}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Student Formal Email Template Generator
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Generate polite, ready-to-send emails for Internship Inquiry, LOR Request, Assignment Extension, or Fee Receipt in one click.
          </p>
        </div>
        <Button type="button" onClick={copyAll}>
          {copied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
          {copied ? "Copied Email" : "Copy Subject & Body"}
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ["internship", "Internship Inquiry"],
            ["lor", "LOR Request"],
            ["extension", "Assignment Extension"],
            ["receipt", "Fee Receipt / Office"],
          ] as [TemplateId, string][]
        ).map(([id, label]) => (
          <Button
            key={id}
            type="button"
            size="sm"
            variant={template === id ? "default" : "outline"}
            onClick={() => setTemplate(id)}
          >
            {label}
          </Button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Mail className="h-4 w-4 text-primary" />
              Email Details (Dummy Sample)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <Input value={studentName} onChange={(e) => setStudentName(e.target.value)} placeholder="Your Name" />
              <Input value={rollNo} onChange={(e) => setRollNo(e.target.value)} placeholder="Enrollment / Roll No." />
            </div>
            <Input value={course} onChange={(e) => setCourse(e.target.value)} placeholder="Course & Semester" />
            <div className="grid gap-3 sm:grid-cols-2">
              <Input value={recipientName} onChange={(e) => setRecipientName(e.target.value)} placeholder="Professor / HR Name" />
              <Input value={orgName} onChange={(e) => setOrgName(e.target.value)} placeholder="Company / Department" />
            </div>
            <Input value={extraDetail} onChange={(e) => setExtraDetail(e.target.value)} placeholder="Role / Subject / Document" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Preview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-lg border border-border bg-muted/40 px-3 py-2 text-sm font-semibold">
              Subject: {subject}
            </div>
            <pre className="whitespace-pre-wrap rounded-lg border border-border bg-muted/20 p-4 font-sans text-sm leading-relaxed text-foreground">
              {body}
            </pre>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="student-email-maker"
        title="How to Write a Formal Student Email"
        steps={[
          "Choose the scenario: Internship Inquiry, LOR Request, Assignment Extension, or Office Request.",
          "Replace the dummy sample fields with your Name, Enrollment Number, Recipient, and Subject.",
          "Click Copy Subject & Body and paste directly into Gmail or Outlook.",
        ]}
        faqs={[
          {
            question: "Should I include my Enrollment / Roll Number when emailing faculty?",
            answer:
              "Yes, professors teach hundreds of students—including your Roll Number and Semester helps them respond much faster.",
          },
          {
            question: "Is any personal data stored?",
            answer: "No, everything runs 100% locally in your browser.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/cover-letter-maker", label: "Internship Cover Letter" },
          { href: "/tools/bonafide-letter-maker", label: "Bonafide & TC Letter Maker" },
          { href: "/tools/leave-letter-maker", label: "Leave Letter Maker" },
        ]}
      />
    </div>
  );
}
