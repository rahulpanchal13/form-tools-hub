import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EXAM_PRESETS, getPresetLimitLabel } from "@/lib/presets";
import { AdSlot } from "@/components/AdSlot";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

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
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Exam-Wise Photo & Signature Presets
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Select your exam below to open the pre-configured 1-click resizer & KB
          compressor.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {EXAM_PRESETS.map((preset) => (
          <Link key={preset.slug} href={`/presets/${preset.slug}`} className="group block">
            <Card className="flex h-full flex-col justify-between transition hover:border-foreground/40 hover:shadow-md">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="secondary">{preset.category}</Badge>
                  <span className="text-xs font-medium text-muted-foreground">
                    {preset.widthPx} × {preset.heightPx} px • {preset.minKb}–{preset.maxKb} KB
                  </span>
                </div>
                <CardTitle className="mt-2 group-hover:underline">
                  {preset.examName}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 pt-0">
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {preset.notes}
                </p>
                <div className="flex flex-wrap gap-2 text-[11px]">
                  <span className="rounded bg-muted px-2 py-0.5 font-medium text-foreground">
                    {getPresetLimitLabel(preset)}
                  </span>
                  <span className="rounded bg-primary/10 px-2 py-0.5 font-semibold text-primary">
                    Target: {preset.targetKb} KB
                  </span>
                </div>
                {preset.warning && (
                  <p className="text-[11px] font-medium text-amber-700 dark:text-amber-300">
                    {preset.warning}
                  </p>
                )}
                <div className="flex items-center gap-1 text-xs font-semibold text-primary">
                  <span>Use This Preset</span>
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <AdSlot variant="banner" />
    </div>
  );
}
