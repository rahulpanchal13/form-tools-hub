export interface ExamPreset {
  slug: string;
  examName: string;
  shortName: string;
  category: "Photo" | "Signature" | "Thumb" | "Declaration";
  widthPx: number;
  heightPx: number;
  minKb: number;
  maxKb: number;
  targetKb: number;
  format: "image/jpeg" | "image/png";
  notes: string;
  warning?: string;
  liveCapture?: boolean;
  verifiedLimit?: boolean;
  lastChecked?: string;
  officialNoticeUrl?: string;
  seoTitle: string;
  seoDescription: string;
}

export const EXAM_PRESETS: ExamPreset[] = [
  {
    slug: "ojas-photo-resizer",
    examName: "OJAS / GPSC / GSSSB Passport Photo",
    shortName: "OJAS / GPSC Photo",
    category: "Photo",
    widthPx: 144,
    heightPx: 200,
    minKb: 10,
    maxKb: 15,
    targetKb: 14,
    format: "image/jpeg",
    verifiedLimit: true,
    notes:
      "OJAS Gujarat requires JPG photo (5 cm high × 3.6 cm wide, 144×200 px) between 10 KB and 15 KB.",
    seoTitle: "OJAS & GPSC Photo Resizer (10–15 KB, 144×200 px) - Free Online",
    seoDescription:
      "Resize and compress passport photo for Gujarat OJAS, GPSC, GSSSB, and Police Bharti forms to 10–15 KB (144×200 px) in 1 click. 100% private client-side tool.",
  },
  {
    slug: "ojas-signature-resizer",
    examName: "OJAS / GPSC / GSSSB Signature",
    shortName: "OJAS / GPSC Sign",
    category: "Signature",
    widthPx: 300,
    heightPx: 100,
    minKb: 10,
    maxKb: 15,
    targetKb: 14,
    format: "image/jpeg",
    verifiedLimit: true,
    notes:
      "OJAS Gujarat signature must be in JPG format (2.5 cm high × 7.5 cm wide, 300×100 px) between 10 KB and 15 KB.",
    seoTitle: "OJAS & GPSC Signature Resizer (10–15 KB, 300×100 px) - Free Online",
    seoDescription:
      "Resize signature for Gujarat OJAS, GPSC, and GSSSB exam forms to 10–15 KB (300×100 px) instantly without uploading your file.",
  },
  {
    slug: "ssc-photo-resizer",
    examName: "SSC (CGL / CHSL / MTS / GD) Photo",
    shortName: "SSC Photo",
    category: "Photo",
    widthPx: 200,
    heightPx: 230,
    minKb: 20,
    maxKb: 50,
    targetKb: 42,
    format: "image/jpeg",
    liveCapture: true,
    warning:
      "Photo is captured live in the SSC application form. Requirements can differ — check the official notice for each exam.",
    notes:
      "SSC photo upload (where required) is JPEG (3.5 cm × 4.5 cm, 200×230 px) between 20 KB and 50 KB.",
    seoTitle: "SSC Photo Resizer (20–50 KB) - CGL, CHSL, MTS, GD",
    seoDescription:
      "Convert and compress photo to 20–50 KB for SSC CGL, CHSL, MTS, and GD forms. Note: SSC forms capture photo live — check your exam notice.",
  },
  {
    slug: "ssc-signature-resizer",
    examName: "SSC Signature Resizer",
    shortName: "SSC Sign",
    category: "Signature",
    widthPx: 140,
    heightPx: 60,
    minKb: 10,
    maxKb: 20,
    targetKb: 18,
    format: "image/jpeg",
    verifiedLimit: true,
    warning: "Check the official notice for each SSC exam before uploading.",
    notes: "SSC signature must be JPEG (4.0 cm × 2.0 cm, 140×60 px) between 10 KB and 20 KB.",
    seoTitle: "SSC Signature Resizer (10–20 KB) - Free Online Tool",
    seoDescription:
      "Resize your signature image to 10–20 KB for SSC online application forms instantly.",
  },
  {
    slug: "upsc-photo-resizer",
    examName: "UPSC (IAS / NDA / CDS) Photo",
    shortName: "UPSC Photo",
    category: "Photo",
    widthPx: 400,
    heightPx: 400,
    minKb: 20,
    maxKb: 200,
    targetKb: 120,
    format: "image/jpeg",
    verifiedLimit: true,
    warning: "Limits can differ by exam. Check your notice.",
    notes:
      "UPSC requires JPG photo between 350×350 px and 1000×1000 px, size 20 KB to 200 KB.",
    seoTitle: "UPSC Photo Resizer (350px–1000px, 20–200 KB) - Free Tool",
    seoDescription:
      "Resize passport photo for UPSC CSE, NDA, CDS forms with exact pixel dimensions and 20–200 KB size.",
  },
  {
    slug: "upsc-signature-resizer",
    examName: "UPSC Signature Resizer",
    shortName: "UPSC Sign",
    category: "Signature",
    widthPx: 400,
    heightPx: 300,
    minKb: 20,
    maxKb: 100,
    targetKb: 90,
    format: "image/jpeg",
    verifiedLimit: true,
    warning: "Limits can differ by exam. Check your notice.",
    notes:
      "UPSC signature must be clear JPG between 20 KB and 100 KB, suited to three signatures one below the other.",
    seoTitle: "UPSC Signature Resizer (20–100 KB) - Free Online",
    seoDescription:
      "Resize and compress signature for UPSC online forms within 20 KB to 100 KB (suited to three signatures one below the other).",
  },
  {
    slug: "neet-photo-resizer",
    examName: "NEET / JEE (NTA) Passport Photo",
    shortName: "NEET / NTA Photo",
    category: "Photo",
    widthPx: 200,
    heightPx: 230,
    minKb: 10,
    maxKb: 200,
    targetKb: 95,
    format: "image/jpeg",
    notes: "NTA NEET/JEE passport photo in JPG format between 10 KB and 200 KB.",
    seoTitle: "NEET & JEE Photo Resizer (10–200 KB) - NTA Format",
    seoDescription:
      "Resize passport photo for NTA NEET and JEE Main forms between 10 KB and 200 KB.",
  },
  {
    slug: "ibps-photo-resizer",
    examName: "IBPS / SBI / Banking Photo",
    shortName: "IBPS / SBI Photo",
    category: "Photo",
    widthPx: 200,
    heightPx: 230,
    minKb: 20,
    maxKb: 50,
    targetKb: 40,
    format: "image/jpeg",
    notes: "IBPS PO, Clerk, and SBI forms require 200×230 px JPG photo between 20 KB and 50 KB.",
    seoTitle: "IBPS & SBI Photo Resizer (200×230 px, 20–50 KB)",
    seoDescription:
      "Instant 200×230 pixel photo resizer (20–50 KB) for IBPS, SBI, and RBI banking exam forms.",
  },
  {
    slug: "pan-card-photo-resizer",
    examName: "PAN Card (NSDL / UTI) Photo",
    shortName: "PAN Card Photo",
    category: "Photo",
    widthPx: 213,
    heightPx: 213,
    minKb: 5,
    maxKb: 50,
    targetKb: 35,
    format: "image/jpeg",
    notes: "PAN Card photo is 2.5 cm × 2.5 cm (213×213 px at 200 DPI) under 50 KB.",
    seoTitle: "PAN Card Photo Resizer (213×213 px, Under 50 KB)",
    seoDescription:
      "Resize photo to 213×213 px under 50 KB for NSDL and UTIITSL PAN Card applications.",
  },
  {
    slug: "indian-passport-photo-resizer",
    examName: "Indian Passport / Visa Photo",
    shortName: "Passport Photo",
    category: "Photo",
    widthPx: 413,
    heightPx: 531,
    minKb: 20,
    maxKb: 100,
    targetKb: 75,
    format: "image/jpeg",
    notes: "Standard 3.5 cm × 4.5 cm (413×531 px at 300 DPI) photo under 100 KB.",
    seoTitle: "Indian Passport Photo Resizer (3.5×4.5 cm, Under 100 KB)",
    seoDescription:
      "Create 3.5×4.5 cm (413×531 px) passport size photo under 100 KB instantly in your browser.",
  },
];

export const THUMB_DECLARATION_PRESETS: ExamPreset[] = [
  {
    slug: "ibps-thumb",
    examName: "IBPS / SBI Left Thumb Impression",
    shortName: "IBPS / SBI Left Thumb",
    category: "Thumb",
    widthPx: 240,
    heightPx: 240,
    minKb: 20,
    maxKb: 50,
    targetKb: 42,
    format: "image/jpeg",
    notes: "IBPS/SBI Left Thumb Impression: 240×240 px, 20 KB to 50 KB JPG.",
    seoTitle: "IBPS / SBI Left Thumb Impression Resizer (240×240, 20–50 KB)",
    seoDescription: "Resize Left Thumb Impression for IBPS & SBI forms (240×240 px, 20–50 KB).",
  },
  {
    slug: "ibps-decl",
    examName: "IBPS / SBI Hand-Written Declaration",
    shortName: "IBPS / SBI Declaration",
    category: "Declaration",
    widthPx: 800,
    heightPx: 400,
    minKb: 50,
    maxKb: 100,
    targetKb: 85,
    format: "image/jpeg",
    notes: "IBPS/SBI Hand-Written Declaration: 800×400 px, 50 KB to 100 KB JPG.",
    seoTitle: "IBPS / SBI Hand-Written Declaration Resizer (800×400, 50–100 KB)",
    seoDescription: "Resize Hand-Written Declaration for IBPS & SBI forms (800×400 px, 50–100 KB).",
  },
  {
    slug: "neet-thumb",
    examName: "NTA NEET Left & Right Thumb Impression",
    shortName: "NEET Thumb Impression",
    category: "Thumb",
    widthPx: 240,
    heightPx: 240,
    minKb: 10,
    maxKb: 200,
    targetKb: 80,
    format: "image/jpeg",
    notes: "NTA NEET Left & Right Thumb Impression: 10 KB to 200 KB JPG.",
    seoTitle: "NEET Thumb Impression Resizer (10–200 KB)",
    seoDescription: "Resize Left & Right Thumb Impression for NTA NEET forms (10–200 KB).",
  },
  {
    slug: "rrb-decl",
    examName: "Railway RRB / SSC Hand-Written Declaration",
    shortName: "Railway / SSC Declaration",
    category: "Declaration",
    widthPx: 800,
    heightPx: 400,
    minKb: 50,
    maxKb: 100,
    targetKb: 80,
    format: "image/jpeg",
    notes: "Railway RRB / SSC Hand-Written Declaration: 50 KB to 100 KB JPG.",
    seoTitle: "Railway RRB / SSC Declaration Resizer (50–100 KB)",
    seoDescription: "Resize Hand-Written Declaration for Railway RRB & SSC forms (50–100 KB).",
  },
];

export const CAMERA_PRESET_SLUGS = [
  "ojas-photo-resizer",
  "ssc-photo-resizer",
  "upsc-photo-resizer",
  "indian-passport-photo-resizer",
] as const;

export function getPresetBySlug(slug: string): ExamPreset | undefined {
  return (
    EXAM_PRESETS.find((p) => p.slug === slug) ??
    THUMB_DECLARATION_PRESETS.find((p) => p.slug === slug)
  );
}

export function getPresetLimitLabel(preset: ExamPreset): string {
  if (preset.liveCapture) {
    return `Only if your notice asks for upload: ${preset.minKb}–${preset.maxKb} KB`;
  }
  const prefix = preset.verifiedLimit ? "Official limit" : "Listed limit";
  return `${prefix}: ${preset.minKb}–${preset.maxKb} KB`;
}
