import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SQL Query Formatter & Beautifier (DBMS Lab)",
  description:
    "Format and beautify messy SQL queries with uppercase keywords and clean indentation for DBMS labs, assignments, and interviews.",
  keywords: [
    "sql formatter online free",
    "sql query beautifier",
    "dbms lab sql formatter",
    "pretty print sql online",
  ],
  alternates: { canonical: "/tools/sql-formatter" },
  openGraph: {
    title: "SQL Query Formatter & Beautifier (DBMS Lab)",
    description: "Format and beautify messy SQL queries with uppercase keywords and clean indentation for DBMS labs, assignments, and interviews.",
    url: "/tools/sql-formatter",
    type: "website",
  },
};

export default function SqlFormatterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
