import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for FormSeva Hub. Learn how your photos, signatures, and PDF documents stay 100% private on your device.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Privacy Policy
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Last updated: December 22, 2026
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>1. 100% Client-Side File Processing (Zero Server Upload)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            At <strong>FormSeva Hub</strong>, your document privacy is our top priority.
            All image resizing, cropping, signature cleaning, KB compression, and PDF
            merging/conversion tools run entirely inside your own web browser using
            HTML5 Canvas and client-side JavaScript.
          </p>
          <p>
            <strong>We never upload, collect, view, or store</strong> your passport
            photos, signatures, Aadhar cards, marksheets, or PDFs on any external server
            or database.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>2. Analytics & Cookies</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            We use Google Analytics to understand general website traffic (such as page
            views, country, and device type) in order to improve our tools. Your browser
            may also store local preferences (such as selected language and Dark/Light
            theme) in <code>localStorage</code>.
          </p>
          <p>
            When third-party advertising partners (such as Google AdSense) are enabled,
            they may use cookies to serve relevant ads based on your visits to this and
            other websites. You can manage ad personalization in your Google Ad Settings.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>3. Contact</CardTitle>
        </CardHeader>
        <CardContent className="text-sm leading-relaxed text-muted-foreground">
          If you have any questions about this Privacy Policy, please reach out via our{" "}
          <a href="/contact" className="font-semibold text-primary underline">
            Contact Us
          </a>{" "}
          page.
        </CardContent>
      </Card>
    </div>
  );
}
