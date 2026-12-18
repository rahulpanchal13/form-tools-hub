export interface ToolMeta {
  id: string;
  href: string;
  title: string;
  gujaratiHint: string;
  description: string;
  badge: string;
  category: "Image & Photo" | "PDF & Docs" | "Calculators";
}

export const TOOLS: ToolMeta[] = [
  {
    id: "photo-resizer",
    href: "/tools/photo-resizer",
    title: "Exam Photo & Signature Resizer",
    gujaratiHint: "OJAS, SSC, UPSC, NEET, PAN mate 1-click size",
    description:
      "Resize photo or signature to exact pixel dimensions and target KB (15KB, 20-50KB, 100KB) using official exam presets.",
    badge: "Most Popular",
    category: "Image & Photo",
  },
  {
    id: "kb-compressor",
    href: "/tools/kb-compressor",
    title: "Exact KB Image Compressor",
    gujaratiHint: "Photo/Document ni size exact KB ma ghatado",
    description:
      "Compress any JPG, PNG, or WebP image to an exact target size (15KB, 20KB, 50KB, 100KB, 200KB) without losing clarity.",
    badge: "Fast",
    category: "Image & Photo",
  },
  {
    id: "date-on-photo",
    href: "/tools/date-on-photo",
    title: "Name & Date on Photo (DOP)",
    gujaratiHint: "Photo par Name ane Date of Photo (DOP) lakho",
    description:
      "Add a clean white strip with your Name and Date of Photo (DOP) as required in SSC, Railway, and state govt exams.",
    badge: "Exam Special",
    category: "Image & Photo",
  },
  {
    id: "pdf-merger",
    href: "/tools/pdf-merger",
    title: "PDF Merger & Page Reorder",
    gujaratiHint: "Marksheet, Caste Certi badhu 1 PDF ma jodo",
    description:
      "Combine multiple PDF documents into a single clean PDF file, reorder pages, and download instantly.",
    badge: "100% Private",
    category: "PDF & Docs",
  },
  {
    id: "jpg-to-pdf",
    href: "/tools/jpg-to-pdf",
    title: "JPG / PNG to PDF Converter",
    gujaratiHint: "Photo/Scan documents mathi A4 PDF banavo",
    description:
      "Convert one or multiple scanned document photos into a crisp A4 or auto-fit PDF ready for portal upload.",
    badge: "Essential",
    category: "PDF & Docs",
  },
  {
    id: "age-calculator",
    href: "/tools/age-calculator",
    title: "Exam Age & Eligibility Calculator",
    gujaratiHint: "Cut-off date pramane exact umar gano",
    description:
      "Calculate your exact age in Years, Months, and Days as of any exam cut-off date, plus check category age relaxation.",
    badge: "Accurate",
    category: "Calculators",
  },
  {
    id: "percentage-cgpa",
    href: "/tools/percentage-cgpa",
    title: "Percentage & CGPA Calculator",
    gujaratiHint: "CGPA mathi % ane Subject Total gano",
    description:
      "Convert CGPA/SPI to Percentage (9.5 or 10x scale) and calculate total obtained marks & percentage for form entry.",
    badge: "Student Tool",
    category: "Calculators",
  },
  {
    id: "biodata-maker",
    href: "/tools/biodata-maker",
    title: "Instant Biodata / Resume PDF",
    gujaratiHint: "1 minute ma clean Job/Sarkari Biodata PDF",
    description:
      "Fill a simple form to generate and print/save a clean, professional 1-page Biodata or Resume PDF.",
    badge: "New",
    category: "PDF & Docs",
  },
];
