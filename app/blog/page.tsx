import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/lib/blogs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Student & Exam Guides — OJAS, SSC, GTU CGPA, Attendance & More",
  description:
    "Step-by-step guides for OJAS/GPSC & SSC photo-signature rules, GTU CGPA to percentage formula, 75% college attendance math, negative marking, and gold bill calculation.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Student & Exam Guides — AbhyasTools",
    description:
      "Practical guides for Indian exam forms, college GPA formulas, attendance rules, and everyday calculators.",
    url: "/blog",
    type: "website",
  },
};

export default function BlogIndexPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "AbhyasTools", item: "https://abhyastools.in/" },
      { "@type": "ListItem", position: 2, name: "Guides", item: "https://abhyastools.in/blog" },
    ],
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
          <BookOpen className="h-3.5 w-3.5" />
          Student &amp; Exam Guides
        </span>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          How-To Guides, Exam Rules &amp; Formulas
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Clear step-by-step guides for Indian exam forms, university CGPA conversions,
          attendance planning, and daily utility calculations—with 1-click tools.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {BLOG_POSTS.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="group block h-full">
            <Card className="flex h-full flex-col justify-between transition hover:border-foreground/40 hover:shadow-md">
              <CardHeader>
                <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime}
                  </span>
                </div>
                <CardTitle className="text-lg font-bold leading-snug group-hover:underline">
                  {post.title}
                </CardTitle>
                <CardDescription className="pt-1.5 text-sm leading-relaxed">
                  {post.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  Read Guide
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
