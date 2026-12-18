export interface ExamPreset {
  slug: string;
  examName: string;
  shortName: string;
  category: "Photo" | "Signature";
  widthPx: number;
  heightPx: number;
  minKb: number;
  maxKb: number;
  targetKb: number;
  format: "image/jpeg" | "image/png";
  notes: string;
  seoTitle: string;
  seoDescription: string;
}

export const EXAM_PRESETS: ExamPreset[] = [
  {
    slug: "ojas-photo-resizer",
    examName: "OJAS / GPSC / GSSSB Passport Photo",
    shortName: "OJAS / GPSC Photo",
    category: "Photo",
    widthPx: 120,
    heightPx: 150,
    minKb: 5,
    maxKb: 15,
    targetKb: 14,
    format: "image/jpeg",
    notes: "OJAS Gujarat requires JPG photo around 5cm x 3.6cm (120x150 px) under 15 KB.",
    seoTitle: "OJAS & GPSC Photo Resizer (15 KB, 120x150 px) - Free Online",
    seoDescription:
      "Resize and compress passport photo for Gujarat OJAS, GPSC, GSSSB, and Police Bharti forms under 15 KB in 1 click. 100% private client-side tool.",
  },
  {
    slug: "ojas-signature-resizer",
    examName: "OJAS / GPSC / GSSSB Signature",
    shortName: "OJAS / GPSC Sign",
    category: "Signature",
    widthPx: 140,
    heightPx: 60,
    minKb: 5,
    maxKb: 15,
    targetKb: 14,
    format: "image/jpeg",
    notes: "OJAS Gujarat signature must be in JPG format under 15 KB (approx 140x60 px).",
    seoTitle: "OJAS & GPSC Signature Resizer (Under 15 KB) - Free Online",
    seoDescription:
      "Resize signature for Gujarat OJAS, GPSC, and GSSSB exam forms under 15 KB instantly without uploading your file.",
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
    notes: "SSC forms require JPEG photo (3.5cm x 4.5cm) strictly between 20 KB and 50 KB.",
    seoTitle: "SSC Photo Resizer (20KB to 50KB) - CGL, CHSL, MTS, GD",
    seoDescription:
      "Convert and compress photo to 20KB-50KB for SSC CGL, CHSL, MTS, and GD forms in 1 click.",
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
    notes: "SSC signature must be JPEG (4.0cm x 2.0cm) between 10 KB and 20 KB.",
    seoTitle: "SSC Signature Resizer (10KB to 20KB) - Free Online Tool",
    seoDescription:
      "Resize your signature image to 10KB-20KB for SSC online application forms instantly.",
  },
  {
    slug: "upsc-photo-resizer",
    examName: "UPSC (IAS / NDA / CDS) Photo",
    shortName: "UPSC Photo",
    category: "Photo",
    widthPx: 400,
    heightPx: 400,
    minKb: 20,
    maxKb: 300,
    targetKb: 120,
    format: "image/jpeg",
    notes: "UPSC requires JPG photo between 350x350 px and 1000x1000 px, size 20 KB to 300 KB.",
    seoTitle: "UPSC Photo Resizer (350px-1000px, 20KB-300KB) - Free Tool",
    seoDescription:
      "Resize passport photo for UPSC CSE, NDA, CDS forms with exact pixel dimensions and 20KB-300KB size.",
  },
  {
    slug: "upsc-signature-resizer",
    examName: "UPSC Signature Resizer",
    shortName: "UPSC Sign",
    category: "Signature",
    widthPx: 400,
    heightPx: 160,
    minKb: 20,
    maxKb: 300,
    targetKb: 90,
    format: "image/jpeg",
    notes: "UPSC signature must be clear JPG between 20 KB and 300 KB (min 350px width).",
    seoTitle: "UPSC Signature Resizer (20KB to 300KB) - Free Online",
    seoDescription:
      "Resize and compress signature for UPSC online forms within 20KB to 300KB.",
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
    seoTitle: "NEET & JEE Photo Resizer (10KB to 200KB) - NTA Format",
    seoDescription:
      "Resize passport photo for NTA NEET and JEE Main forms between 10KB and 200KB.",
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
    notes: "IBPS PO, Clerk, and SBI forms require 200x230 px JPG photo between 20 KB and 50 KB.",
    seoTitle: "IBPS & SBI Photo Resizer (200x230 px, 20KB-50KB)",
    seoDescription:
      "Instant 200x230 pixel photo resizer (20KB-50KB) for IBPS, SBI, and RBI banking exam forms.",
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
    notes: "PAN Card photo is 2.5cm x 2.5cm (213x213 px at 200 DPI) under 50 KB.",
    seoTitle: "PAN Card Photo Resizer (213x213 px, Under 50 KB)",
    seoDescription:
      "Resize photo to 213x213 px under 50KB for NSDL and UTIITSL PAN Card applications.",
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
    notes: "Standard 3.5cm x 4.5cm (413x531 px at 300 DPI) photo under 100 KB.",
    seoTitle: "Indian Passport Photo Resizer (3.5x4.5 cm, Under 100 KB)",
    seoDescription:
      "Create 3.5x4.5 cm (413x531 px) passport size photo under 100 KB instantly in your browser.",
  },
];

export function getPresetBySlug(slug: string): ExamPreset | undefined {
  return EXAM_PRESETS.find((p) => p.slug === slug);
}
