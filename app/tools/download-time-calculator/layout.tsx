import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lecture Video & File Download Time Calculator | FormSeva Hub",
  description:
    "Calculate exact download time for lecture videos, PDFs, or software ISOs from file size (MB/GB) and internet speed (Mbps).",
  keywords: [
    "file download time calculator",
    "gb to mbps download time",
    "how long to download file calculator",
    "internet speed download estimator",
  ],
  alternates: { canonical: "/tools/download-time-calculator" },
};

export default function DownloadTimeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
