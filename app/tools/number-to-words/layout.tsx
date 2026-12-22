import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Number to Words Converter (Indian Rupees & International) | FormSeva Hub",
  description:
    "Convert any number into English words in Indian (Lakhs, Crores, Rupees) or International (Million, Billion) format for fee challans, cheques, and DD forms.",
  keywords: [
    "number to words converter indian rupees",
    "amount in words for cheque and fee challan",
    "convert number to lakhs and crores words",
    "rupees in words generator",
  ],
  alternates: { canonical: "/tools/number-to-words" },
};

export default function NumberToWordsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
