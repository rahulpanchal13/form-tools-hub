"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EXAM_PRESETS, ExamPreset, getPresetLimitLabel } from "@/lib/presets";
import { useLanguage } from "@/components/LanguageProvider";
import { PhotoResizerTool } from "@/components/tools/PhotoResizerTool";

const WORKSPACE_I18N = {
  en: {
    nowUsing: "Now using:",
    target: "Target",
    ourTarget: "Our target size",
    openPage: (name: string) => `Open ${name} page`,
  },
  gu: {
    nowUsing: "હાલ પસંદ કરેલ:",
    target: "ટાર્ગેટ",
    ourTarget: "અમારો ટાર્ગેટ સાઇઝ",
    openPage: (name: string) => `${name} પેજ ખોલો`,
  },
  hi: {
    nowUsing: "अभी चुना गया:",
    target: "लक्ष्य",
    ourTarget: "हमारा लक्ष्य साइज",
    openPage: (name: string) => `${name} पेज खोलें`,
  },
} as const;

interface PresetWorkspaceProps {
  initialPreset: ExamPreset;
}

export function PresetWorkspace({ initialPreset }: PresetWorkspaceProps) {
  const { lang } = useLanguage();
  const ui = WORKSPACE_I18N[lang];
  const [selectedSlug, setSelectedSlug] = useState(initialPreset.slug);

  const activePreset =
    EXAM_PRESETS.find((p) => p.slug === selectedSlug) ?? initialPreset;
  const isDifferentPreset = activePreset.slug !== initialPreset.slug;

  const h1Title = initialPreset.examName.endsWith("Resizer")
    ? initialPreset.examName
    : `${initialPreset.examName} Resizer`;

  return (
    <>
      <div className="mb-6 space-y-2">
        <span className="inline-block rounded-md bg-primary/15 px-2.5 py-1 text-xs font-semibold text-primary">
          {activePreset.category} Preset • {activePreset.widthPx}×
          {activePreset.heightPx} px
        </span>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {h1Title}
        </h1>

        {isDifferentPreset ? (
          <div className="space-y-2 pt-1">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-primary/30 bg-primary/10 px-3 py-2 text-xs">
              <div className="space-y-0.5">
                <p className="font-semibold text-foreground">
                  {ui.nowUsing} {activePreset.examName}
                </p>
                <p className="text-muted-foreground">
                  {activePreset.widthPx}×{activePreset.heightPx} px •{" "}
                  {getPresetLimitLabel(activePreset)} • {ui.target}:{" "}
                  {activePreset.targetKb} KB
                </p>
              </div>
              <Link
                href={`/presets/${activePreset.slug}`}
                className="inline-flex shrink-0 items-center gap-1 font-semibold text-primary hover:underline"
              >
                {ui.openPage(activePreset.shortName)}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            {activePreset.warning && (
              <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-800 dark:text-amber-300">
                {activePreset.warning}
              </div>
            )}
          </div>
        ) : (
          <>
            {initialPreset.warning && (
              <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-800 dark:text-amber-300">
                {initialPreset.warning}
              </div>
            )}
            <p className="text-sm text-muted-foreground">{initialPreset.notes}</p>
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              <span className="rounded-md border border-border bg-muted/50 px-2.5 py-1 font-medium text-foreground">
                {getPresetLimitLabel(initialPreset)}
              </span>
              <span className="rounded-md border border-primary/30 bg-primary/10 px-2.5 py-1 font-semibold text-primary">
                {ui.ourTarget}: {initialPreset.targetKb} KB
              </span>
              {initialPreset.lastChecked && (
                <span className="rounded-md border border-border bg-muted/40 px-2.5 py-1 text-muted-foreground">
                  Last checked: {initialPreset.lastChecked}
                </span>
              )}
              {initialPreset.officialNoticeUrl && (
                <a
                  href={initialPreset.officialNoticeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md border border-border bg-muted/40 px-2.5 py-1 font-medium text-primary underline-offset-2 hover:underline"
                >
                  Official notice
                </a>
              )}
            </div>
          </>
        )}
      </div>

      <PhotoResizerTool
        initialPresetSlug={initialPreset.slug}
        hidePresetBanner
        onPresetChange={setSelectedSlug}
      />
    </>
  );
}
