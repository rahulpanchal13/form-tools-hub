import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lab Equipment & Component Issue Tracker",
  description:
    "Track Arduino boards, Multimeters, Breadboards, Sensors, and Chemistry Glassware issued from your college lab with return status saved locally.",
  keywords: [
    "college lab equipment issue tracker",
    "electronics component borrow log student",
    "lab glassware return tracker",
    "engineering lab inventory log",
  ],
  alternates: { canonical: "/tools/lab-equipment-log" },
  openGraph: {
    title: "Lab Equipment & Component Issue Tracker",
    description: "Track Arduino boards, Multimeters, Breadboards, Sensors, and Chemistry Glassware issued from your college lab with return status saved locally.",
    url: "/tools/lab-equipment-log",
    type: "website",
  },
};

export default function LabEquipmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
