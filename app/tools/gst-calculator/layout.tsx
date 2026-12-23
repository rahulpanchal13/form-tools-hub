import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GST (5% / 12% / 18% / 28%) Tax Splitter | FormSeva Hub",
  description:
    "Calculate Exclusive and Inclusive GST with CGST + SGST / IGST breakdown (5%, 12%, 18%, 28%) for Commerce students and freelancers.",
  keywords: [
    "gst calculator india exclusive inclusive",
    "cgst sgst igst split calculator",
    "bcom commerce gst calculation",
  ],
  alternates: { canonical: "/tools/gst-calculator" },
};

export default function GstLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
