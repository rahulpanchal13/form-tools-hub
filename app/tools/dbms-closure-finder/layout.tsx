import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DBMS Attribute Closure (X⁺) & Superkey Finder | FormSeva Hub",
  description:
    "Compute Attribute Closure X⁺ from Functional Dependencies (FDs) and check whether a given attribute set is a Superkey in DBMS.",
  keywords: [
    "attribute closure calculator dbms",
    "functional dependency superkey finder",
    "dbms normalization gate",
  ],
  alternates: { canonical: "/tools/dbms-closure-finder" },
};

export default function DbmsClosureLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
