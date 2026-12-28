import type { Metadata } from "next";
import Link from "next/link";
import { getKitBySlug } from "@/lib/kits";
import { ExamFormKitTool } from "@/components/tools/ExamFormKitTool";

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
            OJAS Exam Tools
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-foreground">Exam Form Kit</span>
        </nav>

        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          OJAS Exam Form Kit (Photo, Signature &amp; Verification PDF)
        </h1>

        <p className="text-sm text-muted-foreground">
          Prepare all your OJAS form files on one page — everything runs locally in your browser
          with no uploads and no login.
        </p>
        <p lang="gu" className="text-sm text-foreground/90">
          તમારા OJAS ફોર્મ માટે ફોટો, સહી અને દસ્તાવેજ ચકાસણી માટેની PDF એક જ પેજ પર તૈયાર કરો —
          બધું જ કામ તમારા બ્રાઉઝરમાં જ થાય છે.
        </p>
      </div>

      <ExamFormKitTool kit={kit} />
    </div>
  );
}
