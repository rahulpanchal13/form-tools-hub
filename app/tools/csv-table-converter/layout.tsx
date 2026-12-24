import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CSV / Excel to Markdown Table & JSON Converter",
  description:
    "Convert CSV or Excel tab-separated data into a clean Markdown Table or JSON array locally in your browser with 1-click Copy.",
  keywords: [
    "csv to markdown table converter",
    "csv to json converter online",
    "excel to markdown table",
    "github readme table generator",
  ],
  alternates: { canonical: "/tools/csv-table-converter" },
  openGraph: {
    title: "CSV / Excel to Markdown Table & JSON Converter",
    description: "Convert CSV or Excel tab-separated data into a clean Markdown Table or JSON array locally in your browser with 1-click Copy.",
    url: "/tools/csv-table-converter",
    type: "website",
  },
};

export default function CsvTableConverterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
