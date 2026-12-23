import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Serial Dilution & Lab Stock (C1V1 = C2V2) Calculator | FormSeva Hub",
  description:
    "Calculate stock solution volume using C1V1 = C2V2 and generate a multi-step Serial Dilution concentration table for Biology, Microbiology & Pharmacy.",
  keywords: [
    "serial dilution calculator biology",
    "c1v1 c2v2 stock dilution calculator",
    "microbiology dilution table",
  ],
  alternates: { canonical: "/tools/serial-dilution-calculator" },
};

export default function SerialDilutionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
