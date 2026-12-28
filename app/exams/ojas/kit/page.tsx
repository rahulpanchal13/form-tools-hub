import type { Metadata } from "next";
import { getKitBySlug } from "@/lib/kits";
import { ExamFormKitTool } from "@/components/tools/ExamFormKitTool";
import { OjasKitHeader } from "@/components/tools/OjasKitHeader";

export const metadata: Metadata = {
  title: "OJAS Exam Form Kit — Photo, Signature & Verification PDF in One Place",
  description:
    "Prepare your OJAS photo (ojas_photo.jpg), signature (ojas_signature.jpg), and optional verification PDF (my_documents.pdf) locally in your browser. Free, no upload, no login.",
  alternates: { canonical: "/exams/ojas/kit" },
};

export default function OjasKitPage() {
  const kit = getKitBySlug("ojas")!;
  const pageUrl = "https://abhyastools.in/exams/ojas/kit";

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "AbhyasTools", item: "https://abhyastools.in/" },
      { "@type": "ListItem", position: 2, name: "OJAS Exam Tools", item: "https://abhyastools.in/exams/ojas" },
      { "@type": "ListItem", position: 3, name: "Exam Form Kit", item: pageUrl },
    ],
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <OjasKitHeader />
      <ExamFormKitTool kit={kit} />
    </div>
  );
}
