import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SQL Join Visualizer (Inner, Left, Right, Full)",
  description:
    "Interactive SQL JOIN visualizer for INNER, LEFT, RIGHT, and FULL OUTER joins with live sample table outputs and SQL syntax for DBMS exams.",
  keywords: [
    "sql join visualizer",
    "inner left right full join example",
    "dbms sql query simulator",
  ],
  alternates: { canonical: "/tools/sql-join-visualizer" },
  openGraph: {
    title: "SQL Join Visualizer (Inner, Left, Right, Full)",
    description: "Interactive SQL JOIN visualizer for INNER, LEFT, RIGHT, and FULL OUTER joins with live sample table outputs and SQL syntax for DBMS exams.",
    url: "/tools/sql-join-visualizer",
    type: "website",
  },
};

export default function SqlJoinLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
