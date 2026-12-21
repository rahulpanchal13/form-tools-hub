"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";

interface SubjectRow {
  name: string;
  obtained: number;
  total: number;
}

export default function PercentageCgpaPage() {
  const [cgpa, setCgpa] = useState<string>("8.4");
  const [multiplier, setMultiplier] = useState<number>(9.5);

  const [subjects, setSubjects] = useState<SubjectRow[]>([
    { name: "Subject 1", obtained: 78, total: 100 },
    { name: "Subject 2", obtained: 84, total: 100 },
    { name: "Subject 3", obtained: 72, total: 100 },
  ]);

  const parsedCgpa = parseFloat(cgpa) || 0;
  const cgpaPercent = Math.min(100, Math.max(0, parsedCgpa * multiplier));

  const totalObtained = subjects.reduce((acc, s) => acc + (Number(s.obtained) || 0), 0);
  const totalMax = subjects.reduce((acc, s) => acc + (Number(s.total) || 0), 0);
  const overallPercent = totalMax > 0 ? (totalObtained / totalMax) * 100 : 0;

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          Percentage & CGPA Calculator
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Convert university CGPA/SPI to percentage (9.5x CBSE or 10x GTU scale) or
          calculate total marks & percentage for admission/job forms.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* CGPA Converter */}
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-bold text-slate-900">CGPA / SPI to Percentage</h2>
          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Enter CGPA / SPI
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              max="10"
              value={cgpa}
              onChange={(e) => setCgpa(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-semibold"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              University Formula
            </label>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setMultiplier(9.5)}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
                  multiplier === 9.5
                    ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                    : "border-slate-200 text-slate-600"
                }`}
              >
                CBSE / UGC (× 9.5)
              </button>
              <button
                type="button"
                onClick={() => setMultiplier(10)}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
                  multiplier === 10
                    ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                    : "border-slate-200 text-slate-600"
                }`}
              >
                GTU / Direct (× 10)
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-indigo-50 p-4 text-center">
            <p className="text-xs font-semibold uppercase text-indigo-700">
              Equivalent Percentage
            </p>
            <p className="mt-1 text-3xl font-extrabold text-slate-900">
              {cgpaPercent.toFixed(2)}%
            </p>
          </div>
        </div>

        {/* Subject Marks Calculator */}
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">
              Subject Marks & % Calculator
            </h2>
            <button
              type="button"
              onClick={() =>
                setSubjects((prev) => [
                  ...prev,
                  { name: `Subject ${prev.length + 1}`, obtained: 0, total: 100 },
                ])
              }
              className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-200"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </button>
          </div>

          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {subjects.map((sub, i) => (
              <div key={i} className="grid grid-cols-12 items-center gap-2">
                <input
                  type="text"
                  value={sub.name}
                  onChange={(e) => {
                    const copy = [...subjects];
                    copy[i].name = e.target.value;
                    setSubjects(copy);
                  }}
                  className="col-span-5 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                />
                <input
                  type="number"
                  value={sub.obtained}
                  onChange={(e) => {
                    const copy = [...subjects];
                    copy[i].obtained = Number(e.target.value);
                    setSubjects(copy);
                  }}
                  className="col-span-3 rounded-lg border border-slate-300 px-2 py-1.5 text-xs"
                  placeholder="Obt"
                />
                <input
                  type="number"
                  value={sub.total}
                  onChange={(e) => {
                    const copy = [...subjects];
                    copy[i].total = Number(e.target.value);
                    setSubjects(copy);
                  }}
                  className="col-span-3 rounded-lg border border-slate-300 px-2 py-1.5 text-xs"
                  placeholder="Max"
                />
                <button
                  type="button"
                  onClick={() => setSubjects((prev) => prev.filter((_, idx) => idx !== i))}
                  className="col-span-1 flex justify-center text-rose-500 hover:text-rose-700"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-emerald-50 p-4 text-center">
            <p className="text-xs font-semibold text-emerald-800">
              Total: {totalObtained} / {totalMax}
            </p>
            <p className="mt-1 text-2xl font-extrabold text-emerald-900">
              {overallPercent.toFixed(2)}%
            </p>
          </div>
        </div>
      </div>

      <AdSlot variant="banner" />

      <SeoContentSection
        title="How to Convert CGPA / SPI to Percentage"
        steps={[
          "Enter your CGPA or SPI in the left card.",
          "Choose your university's conversion formula: 9.5× (CBSE / UGC standard) or 10× (GTU / direct 10-point scale).",
          "For subject-wise marks, enter Obtained and Max marks on the right card (click '+ Add' for more subjects).",
          "Copy your exact percentage directly into your exam or admission form.",
        ]}
        faqs={[
          {
            question: "Which formula does CBSE / UGC use for CGPA to Percentage?",
            answer:
              "CBSE and many Indian universities use Percentage = CGPA × 9.5. Some technical universities like GTU use (SPI/CGPA - 0.5) × 10 or × 10 depending on the circular — always check your marksheet back.",
          },
          {
            question: "Can I calculate percentage for 10th or 12th board subjects?",
            answer:
              "Yes! Use the Subject Marks & % Calculator on the right to add all your subjects and get the exact total and percentage.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/age-calculator", label: "Exam Age Calculator" },
          { href: "/tools/biodata-maker", label: "Biodata PDF Maker" },
          { href: "/tools/pdf-merger", label: "PDF Merger" },
        ]}
      />
    </div>
  );
}
