import type { Metadata } from "next";
import Link from "next/link";
import { TOOLS } from "@/lib/tools";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "About FormSeva Hub — Free, 100% browser-based tools for Indian exam and sarkari form preparation.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          About FormSeva Hub
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Simple, fast, and 100% private tools built for students and job applicants.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Our Mission</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            Every year, millions of students and job seekers struggle with strict online
            portal requirements — resizing passport photos under 15 KB or 20–50 KB,
            cleaning shadows on paper signatures, adding Name &amp; Date on Photo (DOP),
            merging marksheet PDFs, and calculating exact age on cut-off dates.
          </p>
          <p>
            <strong>FormSeva Hub</strong> solves all of these in one clean, zero-login
            website available in <strong>English, ગુજરાતી, and हिन्दी</strong>. Because
            all processing runs locally inside your browser, your confidential documents
            never leave your phone or computer.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Available Tools ({TOOLS.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="grid gap-2 text-sm sm:grid-cols-2">
            {TOOLS.map((tool) => (
              <li key={tool.id}>
                <Link href={tool.href} className="font-medium text-primary hover:underline">
                  • {tool.title}
                </Link>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
