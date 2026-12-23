import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Student BMR, Calorie & Daily Protein Calculator | FormSeva Hub",
  description:
    "Calculate BMI, Basal Metabolic Rate (BMR), Daily Maintenance Calories (TDEE), and recommended Daily Protein intake for hostel & college students.",
  keywords: [
    "student bmr calorie calculator",
    "daily protein target calculator",
    "bmi tdee mifflin st jeor",
  ],
  alternates: { canonical: "/tools/student-bmr-protein-calculator" },
};

export default function StudentBmrProteinLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
