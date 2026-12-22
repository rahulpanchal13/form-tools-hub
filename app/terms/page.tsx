import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of Use and Disclaimer for FormSeva Hub exam and government form utility tools.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Terms of Use
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Last updated: December 22, 2026
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>1. Independent Utility Platform</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            FormSeva Hub is an independent, free online utility platform created to help
            students and job applicants prepare photos, signatures, and PDFs for online
            forms. We are <strong>not affiliated with any government department</strong>,
            OJAS, GPSC, SSC, UPSC, NTA, IBPS, or any examination authority.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>2. Accuracy of Exam Presets & Calculators</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            While we keep our exam presets (pixel dimensions and KB limits) and age/CGPA
            calculators updated according to standard notifications, official exam
            requirements may change. Users are advised to verify the exact dimensions,
            file size, and cut-off dates mentioned in the official recruitment
            notification before submitting their final application.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>3. Acceptable Use</CardTitle>
        </CardHeader>
        <CardContent className="text-sm leading-relaxed text-muted-foreground">
          These tools are provided &ldquo;as is&rdquo; for lawful personal and
          educational use. Automated scraping, abuse, or redistribution of the site
          without permission is prohibited.
        </CardContent>
      </Card>
    </div>
  );
}
