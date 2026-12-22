import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Abroad Exam & University Timezone Converter (IST ↔ UTC/EST/GMT) | FormSeva Hub",
  description:
    "Convert India (IST) time to UTC, US EST, US PST, UK GMT/BST, and Australia AEST for IELTS, GRE, TOEFL, and foreign university deadlines.",
  keywords: [
    "ist to est utc timezone converter",
    "university deadline timezone converter india",
    "gre toefl exam time converter",
    "india time to usa uk australia time",
  ],
  alternates: { canonical: "/tools/timezone-converter" },
};

export default function TimezoneConverterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
