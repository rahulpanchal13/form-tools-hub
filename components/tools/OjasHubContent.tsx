"use client";

import Link from "next/link";
import { AlertTriangle, ArrowRight, CheckCircle2, FileText, Image as ImageIcon } from "lucide-react";
import { ExamPreset, getPresetLimitLabel } from "@/lib/presets";
import { useLanguage } from "@/components/LanguageProvider";
import { PhotoResizerTool } from "@/components/tools/PhotoResizerTool";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface OjasHubContentProps {
  ojasPhoto: ExamPreset;
  ojasSign: ExamPreset;
}

const HUB_UI = {
  en: {
    breadcrumb: "OJAS Exam Tools",
    h1: "OJAS / GPSC / GSSSB Photo, Signature & Document Tools",
    introEn:
      "Resize your OJAS passport photo and signature to exact 10–15 KB JPG limits in one place, clean paper shadows, and prepare document PDFs privately in your browser.",
    introGu:
      "ગુજરાત OJAS, GPSC અને GSSSB ભરતી ફોર્મ માટે પાસપોર્ટ ફોટો અને સહી એક જ જગ્યાએ 10–15 KB માં રિસાઇઝ કરો, સહીનું બેકગ્રાઉન્ડ ચોખ્ખું સફેદ બનાવો અને ડોક્યુમેન્ટ PDF તૈયાર કરો.",
    kitTitle: "Prepare Photo, Signature & Verification PDF together",
    kitSub: "એક જ પેજ પર OJAS ફોટો, સહી અને ડોક્યુમેન્ટ PDF તૈયાર કરો.",
    kitBtn: "Open OJAS Form Kit",
    target: "Target",
    openPreset: (name: string) => `Open dedicated ${name} page`,
    resizerTitle: "Quick OJAS Photo & Signature Resizer",
    resizerSub:
      "ઉપરથી Photo અથવા Signature પસંદ કરી ફાઇલ અપલોડ કરો — સાઇઝ આપમેળે 10–15 KB ની વચ્ચે સેટ થઈ જશે.",
    rulesTitle: "OJAS Form Upload Rules (English & ગુજરાતી)",
    toolsTitle: "OJAS Document & Form Helper Tools",
    toolsSub: "ફોર્મ ભરતા સમયે ઉપયોગી સહી ક્લીનર, PDF ટૂલ્સ અને ઉંમર ગણતરીના ટૂલ્સ:",
    openTool: "Open tool",
    faqTitle: "OJAS Photo & Signature FAQs (English & ગુજરાતી)",
  },
  gu: {
    breadcrumb: "OJAS પરીક્ષા ટૂલ્સ",
    h1: "OJAS / GPSC / GSSSB ફોટો, સહી અને ડોક્યુમેન્ટ ટૂલ્સ",
    introEn: "",
    introGu:
      "ગુજરાત OJAS, GPSC અને GSSSB ભરતી ફોર્મ માટે પાસપોર્ટ ફોટો અને સહી એક જ જગ્યાએ 10–15 KB માં રિસાઇઝ કરો, સહીનું બેકગ્રાઉન્ડ ચોખ્ખું સફેદ બનાવો અને ડોક્યુમેન્ટ PDF તૈયાર કરો.",
    kitTitle: "ફોટો, સહી અને વેરિફિકેશન PDF એકસાથે તૈયાર કરો",
    kitSub: "એક જ પેજ પર OJAS ફોટો, સહી અને ડોક્યુમેન્ટ PDF તૈયાર કરો.",
    kitBtn: "OJAS ફોર્મ કિટ ખોલો",
    target: "ટાર્ગેટ",
    openPreset: (name: string) => `${name} પેજ ખોલો`,
    resizerTitle: "ઝડપી OJAS ફોટો અને સહી રિસાઇઝર",
    resizerSub:
      "ઉપરથી Photo અથવા Signature પસંદ કરી ફાઇલ અપલોડ કરો — સાઇઝ આપમેળે 10–15 KB ની વચ્ચે સેટ થઈ જશે.",
    rulesTitle: "OJAS ફોર્મ અપલોડ નિયમો",
    toolsTitle: "OJAS ડોક્યુમેન્ટ અને ફોર્મ હેલ્પર ટૂલ્સ",
    toolsSub: "ફોર્મ ભરતા સમયે ઉપયોગી સહી ક્લીનર, PDF ટૂલ્સ અને ઉંમર ગણતરીના ટૂલ્સ:",
    openTool: "ટૂલ ખોલો",
    faqTitle: "OJAS ફોટો અને સહી અંગેના પ્રશ્નો (FAQ)",
  },
  hi: {
    breadcrumb: "OJAS परीक्षा टूल्स",
    h1: "OJAS / GPSC / GSSSB फोटो, साइन और डॉक्यूमेंट टूल्स",
    introEn:
      "गुजरात OJAS, GPSC और GSSSB भर्ती फॉर्म के लिए पासपोर्ट फोटो और हस्ताक्षर एक ही जगह 10–15 KB में रिसाइज करें, हस्ताक्षर का बैकग्राउंड सफेद करें और डॉक्यूमेंट PDF तैयार करें।",
    introGu: "",
    kitTitle: "फोटो, हस्ताक्षर और वेरिफिकेशन PDF एक साथ तैयार करें",
    kitSub: "एक ही पेज पर OJAS फोटो, साइन और डॉक्यूमेंट PDF तैयार करें।",
    kitBtn: "OJAS फॉर्म किट खोलें",
    target: "लक्ष्य",
    openPreset: (name: string) => `${name} पेज खोलें`,
    resizerTitle: "त्वरित OJAS फोटो और साइन रिसाइजर",
    resizerSub:
      "ऊपर से Photo या Signature चुनकर फाइल अपलोड करें — साइज अपने आप 10–15 KB के बीच सेट हो जाएगा।",
    rulesTitle: "OJAS फॉर्म अपलोड नियम",
    toolsTitle: "OJAS डॉक्यूमेंट और फॉर्म हेल्पर टूल्स",
    toolsSub: "फॉर्म भरते समय उपयोगी साइन क्लीनर, PDF टूल्स और उम्र कैलकुलेटर:",
    openTool: "टूल खोलें",
    faqTitle: "OJAS फोटो और साइन से जुड़े सवाल (FAQ)",
  },
} as const;

const TOOLS_LIST = [
  {
    href: "/tools/signature-cleaner",
    en: {
      title: "Signature Whitener & Cleaner",
      desc: "Remove grey phone-camera shadow from paper signatures and sharpen dark ink before resizing to 10–15 KB.",
    },
    gu: {
      title: "સહીનું બેકગ્રાઉન્ડ સફેદ કરો",
      desc: "ફોનથી પાડેલા સહીના ફોટાનો ગ્રે શેડો દૂર કરી કાગળ ચોખ્ખો સફેદ બનાવો.",
    },
    hi: {
      title: "हस्ताक्षर बैकग्राउंड क्लीनर",
      desc: "फोन से खींचे हस्ताक्षर के कागज से ग्रे शैडो हटाकर साफ सफेद बैकग्राउंड बनाएं।",
    },
  },
  {
    href: "/tools/photo-bg-changer",
    en: {
      title: "Photo Background Changer",
      desc: "Replace plain wall backgrounds with white or light blue.",
      warning: "Check your exam notice. Edited photos may be rejected.",
    },
    gu: {
      title: "ફોટોનું બેકગ્રાઉન્ડ બદલો",
      desc: "ફોટા પાછળ સફેદ કે આછો વાદળી રંગ સેટ કરો.",
      warning: "તમારી પરીક્ષાની જાહેરાત જરૂર ચકાસો. એડિટ કરેલા ફોટા નામંજૂર થઈ શકે છે.",
    },
    hi: {
      title: "फोटो बैकग्राउंड चेंजर",
      desc: "फोटो के पीछे सफेद या हल्का नीला बैकग्राउंड लगाएं।",
      warning: "अपनी परीक्षा का नोटिफिकेशन जांचें। एडिट किए गए फोटो अस्वीकार हो सकते हैं।",
    },
  },
  {
    href: "/tools/pdf-merger",
    en: {
      title: "PDF Merger & Page Reorder",
      desc: "Combine marksheets, caste certificate, and LC into one PDF and reorder pages offline.",
    },
    gu: {
      title: "માર્કશીટ અને સર્ટિફિકેટ PDF મર્જર",
      desc: "માર્કશીટ, જાતિનો દાખલો અને LC ને એક જ PDF માં જોડો.",
    },
    hi: {
      title: "मार्कशीट और सर्टिफिकेट PDF मर्जर",
      desc: "मार्कशीट, जाति प्रमाणपत्र और LC को एक ही PDF में जोड़ें।",
    },
  },
  {
    href: "/tools/pdf-compressor",
    en: {
      title: "Exact KB PDF Compressor",
      desc: "Shrink scanned document PDFs under 100 KB, 200 KB, or 500 KB directly in your browser.",
    },
    gu: {
      title: "PDF ની સાઇઝ KB માં ઘટાડો",
      desc: "સ્કેન કરેલી PDF ફાઇલની સાઇઝ 100 KB, 200 KB કે 500 KB થી ઓછી કરો.",
    },
    hi: {
      title: "सटीक KB PDF कंप्रेसर",
      desc: "स्कैन की गई PDF फाइल को 100 KB, 200 KB या 500 KB से कम करें।",
    },
  },
  {
    href: "/tools/jpg-to-pdf",
    en: {
      title: "JPG / PNG to PDF Converter",
      desc: "Convert phone-clicked document photos into a single clean A4 PDF.",
    },
    gu: {
      title: "ફોટોમાંથી PDF બનાવો",
      desc: "મોબાઇલથી પાડેલા ડોક્યુમેન્ટ ફોટાને એક A4 PDF માં ફેરવો.",
    },
    hi: {
      title: "JPG / PNG से PDF कन्वर्टर",
      desc: "मोबाइल से खींचे डॉक्यूमेंट फोटो को एक साफ A4 PDF में बदलें।",
    },
  },
  {
    href: "/tools/age-calculator",
    en: {
      title: "Exam Age Calculator",
      desc: "Calculate exact years, months, and days on a cut-off date. Check your specific OJAS advertisement for official age limits and relaxations.",
    },
    gu: {
      title: "પરીક્ષા માટે ઉંમર ગણો",
      desc: "આપેલ તારીખ મુજબ ચોક્કસ ઉંમર (વર્ષ, મહિના, દિવસ) ગણો. સત્તાવાર વયમર્યાદા અને છૂટછાટ માટે તમારી OJAS જાહેરાત અવશ્ય વાંચો.",
    },
    hi: {
      title: "परीक्षा आयु कैलकुलेटर",
      desc: "कट-ऑफ तारीख पर सटीक उम्र (वर्ष, महीने, दिन) निकालें। आधिकारिक आयु सीमा व छूट के लिए अपना OJAS विज्ञापन जरूर देखें।",
    },
  },
  {
    href: "/tools/dv-checklist",
    en: {
      title: "Document Verification Checklist",
      desc: "Keep track of original certificates and self-attested copies before document verification.",
    },
    gu: {
      title: "ડોક્યુમેન્ટ વેરિફિકેશન લિસ્ટ",
      desc: "ડોક્યુમેન્ટ વેરિફિકેશન પહેલાં જરૂરી અસલ પ્રમાણપત્રોની યાદી તપાસો.",
    },
    hi: {
      title: "डॉक्यूमेंट वेरिफिकेशन चेकलिस्ट",
      desc: "डॉक्यूमेंट वेरिफिकेशन से पहले जरूरी मूल प्रमाणपत्रों की सूची जांचें।",
    },
  },
];

const FAQS = [
  {
    en: {
      q: "What is the OJAS passport photo and signature size in KB and pixels?",
      a: "OJAS requires a JPG passport photo of 144×200 px (5 cm high × 3.6 cm wide) between 10 KB and 15 KB, and a JPG signature of 300×100 px (2.5 cm high × 7.5 cm wide) between 10 KB and 15 KB.",
    },
    gu: {
      q: "OJAS ફોર્મમાં પાસપોર્ટ ફોટો અને સહીની સાઇઝ કેટલી હોવી જોઈએ?",
      a: "OJAS માં પાસપોર્ટ ફોટો JPG ફોર્મેટમાં 144×200 પિક્સેલ (ઊંચાઈ 5 cm × પહોળાઈ 3.6 cm) અને 10 KB થી 15 KB ની વચ્ચે હોવો જોઈએ. સહી 300×100 પિક્સેલ (ઊંચાઈ 2.5 cm × પહોળાઈ 7.5 cm) અને 10 KB થી 15 KB ની વચ્ચે હોવી જોઈએ.",
    },
    hi: {
      q: "OJAS फॉर्म में पासपोर्ट फोटो और साइन का साइज कितना होना चाहिए?",
      a: "OJAS में पासपोर्ट फोटो JPG फॉर्मेट में 144×200 पिक्सेल (ऊंचाई 5 cm × चौड़ाई 3.6 cm) और 10 KB से 15 KB के बीच होना चाहिए। साइन 300×100 पिक्सेल (ऊंचाई 2.5 cm × चौड़ाई 7.5 cm) और 10 KB से 15 KB के बीच होना चाहिए।",
    },
  },
  {
    en: {
      q: "Why does OJAS reject photos or signatures below 10 KB?",
      a: "OJAS portals enforce both a 10 KB minimum and a 15 KB maximum. Files smaller than 10 KB are rejected. Our OJAS resizer targets 14 KB and keeps the output at or above 10 KB.",
    },
    gu: {
      q: "10 KB થી ઓછી સાઇઝ હોય તો OJAS ફોટો કે સહી કેમ સ્વીકારતું નથી?",
      a: "OJAS પોર્ટલ પર ઓછામાં ઓછી 10 KB અને વધુમાં વધુ 15 KB ની મર્યાદા છે. 10 KB થી નાની ફાઇલ પોર્ટલ સ્વીકારતું નથી. અમારું ટૂલ 14 KB લક્ષ્ય રાખીને ફાઇલને 10–15 KB ની વચ્ચે જ રાખે છે.",
    },
    hi: {
      q: "10 KB से कम साइज होने पर OJAS फोटो या साइन क्यों अस्वीकार करता है?",
      a: "OJAS पोर्टल पर न्यूनतम 10 KB और अधिकतम 15 KB की सीमा है। 10 KB से छोटी फाइल अस्वीकार हो जाती है। हमारा टूल 14 KB लक्ष्य के साथ फाइल को 10–15 KB के बीच रखता है।",
    },
  },
  {
    en: {
      q: "Are my personal photos and documents uploaded to any server?",
      a: "No. All resizing, signature cleaning, and PDF tools run 100% inside your browser on your phone or computer.",
    },
    gu: {
      q: "શું મારો ફોટો, સહી કે ડોક્યુમેન્ટ કોઈ સર્વર પર અપલોડ થાય છે?",
      a: "ના. બધું જ કામ તમારા ફોન કે કોમ્પ્યુટરના બ્રાઉઝરમાં જ થાય છે — કોઈ ફાઇલ બહાર મોકલાતી નથી.",
    },
    hi: {
      q: "क्या मेरा फोटो, साइन या डॉक्यूमेंट किसी सर्वर पर अपलोड होता है?",
      a: "नहीं। सारा काम 100% आपके फोन या कंप्यूटर के ब्राउज़र में ही होता है — कोई फाइल बाहर नहीं भेजी जाती।",
    },
  },
];

export function OjasHubContent({ ojasPhoto, ojasSign }: OjasHubContentProps) {
  const { lang } = useLanguage();
  const ui = HUB_UI[lang];

  return (
    <>
      {/* Breadcrumb + Hero */}
      <div className="space-y-3">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground"
        >
          <Link href="/" className="hover:text-foreground hover:underline">
            AbhyasTools
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-foreground">{ui.breadcrumb}</span>
        </nav>

        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {ui.h1}
        </h1>

        {ui.introEn && (
          <p className="text-sm leading-relaxed text-muted-foreground">{ui.introEn}</p>
        )}
        {ui.introGu && (
          <p lang="gu" className="text-sm leading-relaxed text-foreground/90">
            {ui.introGu}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/30 bg-primary/10 px-4 py-3">
          <div className="space-y-0.5 text-xs">
            <p className="font-semibold text-foreground">{ui.kitTitle}</p>
            <p lang={lang === "hi" ? "hi" : "gu"} className="text-muted-foreground">
              {ui.kitSub}
            </p>
          </div>
          <Link
            href="/exams/ojas/kit"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground transition hover:opacity-90"
          >
            {ui.kitBtn}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Rules Summary Cards from lib/presets.ts */}
      <section aria-label="OJAS Photo and Signature Rules" className="grid gap-4 sm:grid-cols-2">
        {[ojasPhoto, ojasSign].map((preset) => (
          <Card key={preset.slug}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                  <ImageIcon className="h-3.5 w-3.5" />
                  {preset.category}
                </span>
                <span className="rounded bg-muted px-2 py-0.5 font-mono text-xs font-semibold text-foreground">
                  {preset.widthPx}×{preset.heightPx} px
                </span>
              </div>
              <CardTitle className="mt-1 text-base">{preset.examName}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5 text-xs">
              {lang === "en" && <p className="text-muted-foreground">{preset.notes}</p>}
              {(lang === "en" || lang === "gu") && (
                <p lang="gu" className="text-foreground/90">
                  {preset.category === "Photo"
                    ? `ફોટો સાઇઝ: ${preset.widthPx}×${preset.heightPx} px (ઊંચાઈ 5 cm × પહોળાઈ 3.6 cm) • ${preset.minKb}–${preset.maxKb} KB JPG.`
                    : `સહી સાઇઝ: ${preset.widthPx}×${preset.heightPx} px (ઊંચાઈ 2.5 cm × પહોળાઈ 7.5 cm) • ${preset.minKb}–${preset.maxKb} KB JPG.`}
                </p>
              )}
              {lang === "hi" && (
                <p lang="hi" className="text-foreground/90">
                  {preset.category === "Photo"
                    ? `फोटो साइज: ${preset.widthPx}×${preset.heightPx} px (ऊंचाई 5 cm × चौड़ाई 3.6 cm) • ${preset.minKb}–${preset.maxKb} KB JPG।`
                    : `साइन साइज: ${preset.widthPx}×${preset.heightPx} px (ऊंचाई 2.5 cm × चौड़ाई 7.5 cm) • ${preset.minKb}–${preset.maxKb} KB JPG।`}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <span className="rounded border border-border bg-muted/50 px-2 py-0.5 font-medium text-foreground">
                  {getPresetLimitLabel(preset)}
                </span>
                <span className="rounded border border-primary/30 bg-primary/10 px-2 py-0.5 font-semibold text-primary">
                  {ui.target}: {preset.targetKb} KB
                </span>
              </div>
              <Link
                href={`/presets/${preset.slug}`}
                className="inline-flex items-center gap-1 pt-1 font-semibold text-primary hover:underline"
              >
                {ui.openPreset(preset.shortName)}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* Interactive OJAS-only Resizer */}
      <section aria-label="OJAS Photo and Signature Resizer" className="space-y-3">
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-foreground sm:text-xl">
            {ui.resizerTitle}
          </h2>
          <p lang={lang === "hi" ? "hi" : "gu"} className="text-xs text-muted-foreground sm:text-sm">
            {ui.resizerSub}
          </p>
        </div>

        <PhotoResizerTool
          initialPresetSlug="ojas-photo-resizer"
          allowedPresetSlugs={["ojas-photo-resizer", "ojas-signature-resizer"]}
          hidePresetBanner
        />
      </section>

      {/* Bilingual Upload Rules & Checklist */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <span>{ui.rulesTitle}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-5 text-sm sm:grid-cols-2">
          {lang === "en" && (
            <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
              <li>
                <strong>Photo ({ojasPhoto.widthPx}×{ojasPhoto.heightPx} px):</strong> Light or plain
                white background, clear front-facing face, JPG format strictly between{" "}
                {ojasPhoto.minKb} KB and {ojasPhoto.maxKb} KB.
              </li>
              <li>
                <strong>Signature ({ojasSign.widthPx}×{ojasSign.heightPx} px):</strong> Sign with
                black or dark blue pen on unruled plain white paper, JPG format strictly between{" "}
                {ojasSign.minKb} KB and {ojasSign.maxKb} KB.
              </li>
              <li>
                <strong>Minimum {ojasPhoto.minKb} KB rule:</strong> Files below {ojasPhoto.minKb} KB
                are rejected by the portal. Do not over-compress.
              </li>
              <li>
                <strong>Check advertisement:</strong> Always read your specific OJAS recruitment
                advertisement for any post-specific instructions or age criteria.
              </li>
            </ul>
          )}

          {(lang === "en" || lang === "gu") && (
            <ul lang="gu" className="list-disc space-y-2 pl-5 text-foreground/90">
              <li>
                <strong>ફોટો ({ojasPhoto.widthPx}×{ojasPhoto.heightPx} px):</strong> સાદા સફેદ કે
                આછા બેકગ્રાઉન્ડમાં સીધો પાસપોર્ટ ફોટો, JPG ફોર્મેટ અને {ojasPhoto.minKb}–
                {ojasPhoto.maxKb} KB.
              </li>
              <li>
                <strong>સહી ({ojasSign.widthPx}×{ojasSign.heightPx} px):</strong> લીટી વગરના કોરા
                સફેદ કાગળ પર કાળી કે ઘેરી વાદળી પેનથી સહી કરો, JPG ફોર્મેટ અને {ojasSign.minKb}–
                {ojasSign.maxKb} KB.
              </li>
              <li>
                <strong>ઓછામાં ઓછા {ojasPhoto.minKb} KB જરૂરી:</strong> {ojasPhoto.minKb} KB થી
                ઓછી સાઇઝની ફાઇલ પોર્ટલ પર સ્વીકારાતી નથી.
              </li>
              <li>
                <strong>જાહેરાત ચકાસો:</strong> દરેક ભરતીની ચોક્કસ શરતો અને વયમર્યાદા માટે તમારી
                OJAS જાહેરાત અવશ્ય વાંચો.
              </li>
            </ul>
          )}

          {lang === "hi" && (
            <ul lang="hi" className="list-disc space-y-2 pl-5 text-foreground/90 sm:col-span-2">
              <li>
                <strong>फोटो ({ojasPhoto.widthPx}×{ojasPhoto.heightPx} px):</strong> सादे सफेद या
                हल्के बैकग्राउंड में सीधा पासपोर्ट फोटो, JPG फॉर्मेट और {ojasPhoto.minKb}–
                {ojasPhoto.maxKb} KB।
              </li>
              <li>
                <strong>साइन ({ojasSign.widthPx}×{ojasSign.heightPx} px):</strong> बिना लाइन वाले
                सादे सफेद कागज पर काले या गहरे नीले पेन से साइन करें, JPG फॉर्मेट और {ojasSign.minKb}–
                {ojasSign.maxKb} KB।
              </li>
              <li>
                <strong>न्यूनतम {ojasPhoto.minKb} KB नियम:</strong> {ojasPhoto.minKb} KB से कम
                साइज की फाइल पोर्टल पर अस्वीकार हो जाती है।
              </li>
              <li>
                <strong>विज्ञापन जांचें:</strong> प्रत्येक भर्ती की शर्तों और आयु सीमा के लिए अपना
                OJAS विज्ञापन अवश्य पढ़ें।
              </li>
            </ul>
          )}
        </CardContent>
      </Card>

      {/* Document & Form Tools for OJAS */}
      <section aria-label="OJAS Document and Form Tools" className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-foreground sm:text-xl">{ui.toolsTitle}</h2>
          <p lang={lang === "hi" ? "hi" : "gu"} className="text-xs text-muted-foreground sm:text-sm">
            {ui.toolsSub}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {TOOLS_LIST.map((tool) => {
            const active = tool[lang];
            return (
              <Card key={tool.href} className="flex flex-col">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <FileText className="h-4 w-4 shrink-0 text-primary" />
                    <span>{active.title}</span>
                  </CardTitle>
                  {lang === "en" && (
                    <p lang="gu" className="text-xs font-medium text-primary">
                      {tool.gu.title}
                    </p>
                  )}
                </CardHeader>
                <CardContent className="flex flex-1 flex-col justify-between space-y-3 pt-0 text-xs">
                  <div className="space-y-2.5">
                    <p className="text-muted-foreground">{active.desc}</p>
                    {lang === "en" && (
                      <p lang="gu" className="text-foreground/85">
                        {tool.gu.desc}
                      </p>
                    )}
                    {"warning" in active && active.warning && (
                      <div className="flex items-start gap-1.5 rounded-md border border-amber-500/40 bg-amber-500/10 px-2.5 py-2 font-medium text-amber-800 dark:text-amber-300">
                        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <div className="space-y-0.5">
                          <p>{active.warning}</p>
                          {lang === "en" && "warning" in tool.gu && tool.gu.warning && (
                            <p lang="gu">{tool.gu.warning}</p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                  <Link
                    href={tool.href}
                    className="inline-flex items-center gap-1 pt-1 font-semibold text-primary hover:underline"
                  >
                    {ui.openTool}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Bilingual FAQs */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">{ui.faqTitle}</CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="space-y-2">
            {FAQS.map((faq, i) => (
              <AccordionItem key={i} value={`ojas-faq-${i}`}>
                <AccordionTrigger className="text-left">
                  <span>
                    {faq[lang].q}
                    {lang === "en" && (
                      <span lang="gu" className="block text-xs font-normal text-muted-foreground">
                        {faq.gu.q}
                      </span>
                    )}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="space-y-2">
                  <p>{faq[lang].a}</p>
                  {lang === "en" && (
                    <p lang="gu" className="text-foreground/90">
                      {faq.gu.a}
                    </p>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </>
  );
}
