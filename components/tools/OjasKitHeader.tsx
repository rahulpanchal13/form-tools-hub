"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

const HEADER_UI = {
  en: {
    hub: "OJAS Exam Tools",
    kit: "Exam Form Kit",
    h1: "OJAS Exam Form Kit (Photo, Signature & Verification PDF)",
    subEn:
      "Prepare all your OJAS form files on one page — everything runs locally in your browser with no uploads and no login.",
    subGu:
      "તમારા OJAS ફોર્મ માટે ફોટો, સહી અને દસ્તાવેજ ચકાસણી માટેની PDF એક જ પેજ પર તૈયાર કરો — બધું જ કામ તમારા બ્રાઉઝરમાં જ થાય છે.",
  },
  gu: {
    hub: "OJAS પરીક્ષા ટૂલ્સ",
    kit: "ફોર્મ કિટ",
    h1: "OJAS પરીક્ષા ફોર્મ કિટ (ફોટો, સહી અને વેરિફિકેશન PDF)",
    subEn: "",
    subGu:
      "તમારા OJAS ફોર્મ માટે ફોટો, સહી અને દસ્તાવેજ ચકાસણી માટેની PDF એક જ પેજ પર તૈયાર કરો — બધું જ કામ તમારા બ્રાઉઝરમાં જ થાય છે.",
  },
  hi: {
    hub: "OJAS परीक्षा टूल्स",
    kit: "फॉर्म किट",
    h1: "OJAS परीक्षा फॉर्म किट (फोटो, साइन और वेरिफिकेशन PDF)",
    subEn:
      "अपने OJAS फॉर्म के लिए फोटो, हस्ताक्षर और डॉक्यूमेंट वेरिफिकेशन PDF एक ही पेज पर तैयार करें — सारा काम आपके ब्राउज़र में ही होता है।",
    subGu: "",
  },
} as const;

export function OjasKitHeader() {
  const { lang } = useLanguage();
  const ui = HEADER_UI[lang];

  return (
    <div className="space-y-2.5">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground"
      >
        <Link href="/" className="hover:text-foreground hover:underline">
          AbhyasTools
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/exams/ojas" className="hover:text-foreground hover:underline">
          {ui.hub}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-foreground">{ui.kit}</span>
      </nav>

      <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
        {ui.h1}
      </h1>

      {ui.subEn && <p className="text-sm text-muted-foreground">{ui.subEn}</p>}
      {ui.subGu && (
        <p lang="gu" className="text-sm text-foreground/90">
          {ui.subGu}
        </p>
      )}
    </div>
  );
}
