import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Weekly College & Study Timetable Maker (Printable PDF)",
  description:
    "Create a clean, printable Monday-to-Saturday college lecture or exam study timetable and save as PDF in 1 click. Free and customizable.",
  keywords: [
    "college timetable maker online",
    "study timetable generator pdf",
    "weekly schedule maker for students",
    "printable class timetable",
  ],
  alternates: { canonical: "/tools/timetable-maker" },
  openGraph: {
    title: "Weekly College & Study Timetable Maker (Printable PDF)",
    description: "Create a clean, printable Monday-to-Saturday college lecture or exam study timetable and save as PDF in 1 click. Free and customizable.",
    url: "/tools/timetable-maker",
    type: "website",
  },
};

export default function TimetableMakerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
