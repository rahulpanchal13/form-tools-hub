import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Signature Whitener & Background Cleaner (White BG + 15KB)",
  description:
    "Remove grey shadow from phone-clicked signature photos, make background pure white, sharpen ink, and compress to 15KB or 20KB for OJAS, GPSC, and SSC.",
  keywords: [
    "signature background remover",
    "signature white background online",
    "clean signature photo 15kb",
    "ojas signature cleaner",
  ],
  alternates: { canonical: "/tools/signature-cleaner" },
  openGraph: {
    title: "Signature Whitener & Background Cleaner (White BG + 15KB)",
    description: "Remove grey shadow from phone-clicked signature photos, make background pure white, sharpen ink, and compress to 15KB or 20KB for OJAS, GPSC, and SSC.",
    url: "/tools/signature-cleaner",
    type: "website",
  },
};

export default function SignatureCleanerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
