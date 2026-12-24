import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HRA Rent Receipt Generator (Free Printable PDF)",
  description:
    "Generate clean, printable HRA rent receipts for income tax exemption in 1 minute. Zero login, zero watermark, 100% private.",
  keywords: [
    "rent receipt generator pdf",
    "hra rent receipt format",
    "free rent receipt maker online",
    "tax exemption rent receipt",
  ],
  alternates: { canonical: "/tools/rent-receipt" },
  openGraph: {
    title: "HRA Rent Receipt Generator (Free Printable PDF)",
    description: "Generate clean, printable HRA rent receipts for income tax exemption in 1 minute. Zero login, zero watermark, 100% private.",
    url: "/tools/rent-receipt",
    type: "website",
  },
};

export default function RentReceiptLayout({ children }: { children: React.ReactNode }) {
  return children;
}
