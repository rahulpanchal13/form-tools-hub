"use client";

import { useState } from "react";
import { Printer } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";

export default function BiodataMakerPage() {
  const [data, setData] = useState({
    fullName: "Aarav Patel",
    dob: "15-05-2001",
    gender: "Male",
    phone: "+91 98765 43210",
    email: "aarav.patel@example.com",
    address: "Ahmedabad, Gujarat",
    education: "B.E. / B.Tech (Computer Engineering) — 8.4 CGPA (2023)",
    skills: "MS Office, Gujarati & English Typing, Tally, Basic Accounting",
    languages: "Gujarati, Hindi, English",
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
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Instant Biodata / Resume PDF Maker
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Fill your details and click Print / Save as PDF for a clean 1-page biodata.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-indigo-700"
        >
          <Printer className="h-4 w-4" />
          Print / Save as PDF
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Form */}
        <div className="no-print space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-bold text-slate-900">Enter Your Details</h2>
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
            <div key={key}>
              <label className="block text-xs font-semibold text-slate-600">{label}</label>
              <input
                type="text"
                value={data[key]}
                onChange={(e) => update(key, e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          ))}
          <div>
            <label className="block text-xs font-semibold text-slate-600">
              Education Qualification
            </label>
            <textarea
              rows={2}
              value={data.education}
              onChange={(e) => update("education", e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600">
              Skills / Experience
            </label>
            <textarea
              rows={2}
              value={data.skills}
              onChange={(e) => update("skills", e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600">
              Career Objective
            </label>
            <textarea
              rows={2}
              value={data.objective}
              onChange={(e) => update("objective", e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        {/* Printable A4 Preview */}
        <div className="rounded-2xl border border-slate-300 bg-white p-8 shadow-sm">
          <div className="border-b-2 border-slate-900 pb-4">
            <h2 className="text-2xl font-extrabold uppercase tracking-wide text-slate-900">
              {data.fullName}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {data.phone} • {data.email} • {data.address}
            </p>
          </div>

          <div className="mt-5 space-y-4 text-sm text-slate-800">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                Career Objective
              </h3>
              <p className="mt-1 leading-relaxed">{data.objective}</p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-700">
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
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                Education Qualification
              </h3>
              <p className="mt-1 leading-relaxed">{data.education}</p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                Key Skills
              </h3>
              <p className="mt-1 leading-relaxed">{data.skills}</p>
            </div>

            <div className="pt-8 text-xs text-slate-500">
              I hereby declare that the information furnished above is true to the best of
              my knowledge.
            </div>
          </div>
        </div>
      </div>

      <div className="no-print">
        <AdSlot variant="banner" />
        <SeoContentSection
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
