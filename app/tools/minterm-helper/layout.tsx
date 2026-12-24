import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digital Logic Minterm (Σm) to Boolean SOP Helper",
  description:
    "Convert 2, 3, or 4-variable Digital Logic Minterm indices (Σm) into binary combinations and Sum-of-Products (SOP) Boolean terms for DLD exams.",
  keywords: [
    "minterm to sop boolean expression converter",
    "digital logic design minterm helper",
    "kmap minterm binary table",
  ],
  alternates: { canonical: "/tools/minterm-helper" },
  openGraph: {
    title: "Digital Logic Minterm (Σm) to Boolean SOP Helper",
    description: "Convert 2, 3, or 4-variable Digital Logic Minterm indices (Σm) into binary combinations and Sum-of-Products (SOP) Boolean terms for DLD exams.",
    url: "/tools/minterm-helper",
    type: "website",
  },
};

export default function MintermHelperLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
