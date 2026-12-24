import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Name & Date on Photo (DOP) Maker for SSC & Govt Exams",
  description:
    "Add your Name and Date of Photo (DOP) on a crisp white strip at the bottom of your passport photo for SSC, Railway, and state exam forms.",
  keywords: ["date on photo maker", "name and date on photo", "DOP photo maker SSC", "passport photo with date"],
  alternates: { canonical: "/tools/date-on-photo" },
  openGraph: {
    title: "Name & Date on Photo (DOP) Maker for SSC & Govt Exams",
    description: "Add your Name and Date of Photo (DOP) on a crisp white strip at the bottom of your passport photo for SSC, Railway, and state exam forms.",
    url: "/tools/date-on-photo",
    type: "website",
  },
};

export default function DateOnPhotoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
