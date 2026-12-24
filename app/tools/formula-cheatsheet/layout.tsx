import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quick Exam Formula & Shortcut Cheat Sheet",
  description:
    "Searchable and printable cheat sheet of Maths Formulas, Physics Constants, SQL/Git Commands, and MS Office Shortcuts for quick exam revision.",
  keywords: [
    "maths physics formula cheat sheet",
    "sql git command cheat sheet for students",
    "ms excel word shortcut keys pdf",
    "quick exam revision formulas",
  ],
  alternates: { canonical: "/tools/formula-cheatsheet" },
  openGraph: {
    title: "Quick Exam Formula & Shortcut Cheat Sheet",
    description: "Searchable and printable cheat sheet of Maths Formulas, Physics Constants, SQL/Git Commands, and MS Office Shortcuts for quick exam revision.",
    url: "/tools/formula-cheatsheet",
    type: "website",
  },
};

export default function FormulaCheatsheetLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
