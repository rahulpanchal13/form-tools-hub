import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { BLOG_POSTS, getBlogBySlug } from "@/lib/blogs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      type: "article",
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const pageUrl = `https://abhyastools.in/blog/${post.slug}`;

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.description,
      datePublished: post.publishedAt,
      dateModified: post.publishedAt,
      author: { "@type": "Organization", name: "AbhyasTools" },
      publisher: {
        "@type": "Organization",
        name: "AbhyasTools",
        logo: { "@type": "ImageObject", url: "https://abhyastools.in/icon.svg" },
      },
      mainEntityOfPage: pageUrl,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "AbhyasTools", item: "https://abhyastools.in/" },
        { "@type": "ListItem", position: 2, name: "Guides", item: "https://abhyastools.in/blog" },
        { "@type": "ListItem", position: 3, name: post.title, item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];

  return (
    <article className="mx-auto max-w-3xl space-y-8 px-4 py-8 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />

      <div>
        <nav
          aria-label="Breadcrumb"
          className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground"
        >
          <Link href="/" className="hover:text-foreground hover:underline">
            AbhyasTools
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/blog" className="hover:text-foreground hover:underline">
            Guides
          </Link>
          <span aria-hidden="true">/</span>
          <span className="truncate font-medium text-foreground">{post.title}</span>
        </nav>

        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to All Guides
        </Link>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <span className="font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            {post.category}
          </span>
          <span>•</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {post.readTime}
          </span>
        </div>

        <h1 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {post.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {post.description}
        </p>
      </div>

      {/* Direct Tool Quick Links */}
      <Card className="border-indigo-500/30 bg-indigo-50/40 dark:bg-indigo-500/10">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Try the Free Tools Mentioned in This Guide</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-2.5 sm:grid-cols-2">
          {post.toolLinks.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group flex items-center justify-between rounded-lg border border-border bg-card p-3 transition hover:border-indigo-500"
            >
              <div className="min-w-0 pr-2">
                <div className="truncate text-xs font-bold text-foreground group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                  {tool.label}
                </div>
                <div className="truncate text-[11px] text-muted-foreground">{tool.desc}</div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
            </Link>
          ))}
        </CardContent>
      </Card>

      {/* Article Sections */}
      <div className="space-y-7">
        {post.sections.map((section, idx) => (
          <section key={idx} className="space-y-3">
            <h2 className="text-lg font-bold text-foreground sm:text-xl">
              {section.heading}
            </h2>
            {section.paragraphs.map((p, pIdx) => (
              <p key={pIdx} className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground/90">
                {section.bullets.map((b, bIdx) => (
                  <li key={bIdx}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* FAQs */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Frequently Asked Questions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {post.faqs.map((faq, idx) => (
            <div key={idx} className="space-y-1 border-b border-border pb-3 last:border-0 last:pb-0">
              <h3 className="text-sm font-semibold text-foreground">{faq.question}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </article>
  );
}
