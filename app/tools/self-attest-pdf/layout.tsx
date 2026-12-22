import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Self-Attested & Watermark Document Tool (Image & PDF) | FormSeva Hub",
  description:
    "Add a clean Self-Attested stamp with date or a privacy watermark (For Admission / Exam Use Only) onto your Aadhar, marksheet, or PDF locally in your browser.",
  keywords: [
    "self attested pdf maker online",
    "add self attested stamp on photo",
    "watermark aadhar card for admission",
    "self attest marksheet online free",
  ],
  alternates: { canonical: "/tools/self-attest-pdf" },
};

export default function SelfAttestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
