import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EXAM_PRESETS } from "@/lib/presets";
import { AdSlot } from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "All Exam Photo & Signature Size Presets (OJAS, SSC, UPSC, NEET, PAN)",
  description:
    "Browse official photo and signature pixel dimensions and KB limits for OJAS, GPSC, SSC, UPSC, NEET, IBPS, PAN Card, and Indian Passport.",
  alternates: { canonical: "/presets" },
};

export default function PresetsIndexPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          Exam-Wise Photo & Signature Presets
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Select your exam below to open the pre-configured 1-click resizer & KB
          compressor.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {EXAM_PRESETS.map((preset) => (
          <Link
            key={preset.slug}
            href={`/presets/${preset.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-300 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-700">
                  {preset.category}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  {preset.widthPx} × {preset.heightPx} px • {preset.minKb}–{preset.maxKb} KB
                </span>
              </div>
              <h2 className="mt-2.5 text-base font-bold text-slate-900 group-hover:text-indigo-700">
                {preset.examName}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {preset.notes}
              </p>
            </div>
            <div className="mt-3 flex items-center gap-1 text-xs font-bold text-indigo-600">
              <span>Use This Preset</span>
              <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>

      <AdSlot variant="banner" />
    </div>
  );
}
