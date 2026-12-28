export interface ExamKitConfig {
  slug: string;
  examName: string;
  examNameGu: string;
  photoPresetSlug: string;
  signaturePresetSlug: string;
  photoFileName: string;
  signatureFileName: string;
  documentsFileName: string;
  backHref: string;
  backLabel: string;
}

export const EXAM_KITS: ExamKitConfig[] = [
  {
    slug: "ojas",
    examName: "OJAS / GPSC / GSSSB",
    examNameGu: "OJAS / GPSC / GSSSB",
    photoPresetSlug: "ojas-photo-resizer",
    signaturePresetSlug: "ojas-signature-resizer",
    photoFileName: "ojas_photo.jpg",
    signatureFileName: "ojas_signature.jpg",
    documentsFileName: "my_documents.pdf",
    backHref: "/exams/ojas",
    backLabel: "OJAS Exam Tools",
  },
];

export function getKitBySlug(slug: string): ExamKitConfig | undefined {
  return EXAM_KITS.find((k) => k.slug === slug);
}
