import Link from "next/link";
import { HomeContent } from "@/components/HomeContent";
import { EXAM_PRESETS } from "@/lib/presets";
import { getToolStream, TOOL_STREAMS, TOOLS } from "@/lib/tools";

export default function HomePage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "AbhyasTools",
      alternateName: "abhyastools.in",
      url: "https://abhyastools.in",
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "AbhyasTools",
      url: "https://abhyastools.in",
      logo: "https://abhyastools.in/icon.svg",
      email: "abhyastools@gmail.com",
    },
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "AbhyasTools",
      url: "https://abhyastools.in",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "All",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
      },
      description:
        "300+ free, 100% client-side tools for College Students, Engineering, JEE/NEET, Commerce & Govt Exams (OJAS, SSC, UPSC).",
    },
  ];

  const streams = TOOL_STREAMS.filter((s) => s !== "All Streams");

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeContent />

      {/* Crawlable Full Internal Links Directory for SEO */}
      <section aria-label="All Tools Directory" className="rounded-xl border border-border bg-card p-5">
        <details className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-foreground">
            <span>
              Complete Directory: All {TOOLS.length} Student, Exam &amp; Utility Tools + {EXAM_PRESETS.length} Exam Presets
            </span>
            <span className="text-xs font-medium text-primary group-open:hidden">
              Expand all links
            </span>
            <span className="hidden text-xs font-medium text-muted-foreground group-open:inline">
              Collapse
            </span>
          </summary>

          <div className="mt-5 space-y-6 border-t border-border pt-5">
            <div>
              <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Official Exam Photo &amp; Signature Presets ({EXAM_PRESETS.length})
              </h2>
              <div className="flex flex-wrap gap-2">
                {EXAM_PRESETS.map((preset) => (
                  <Link
                    key={preset.slug}
                    href={`/presets/${preset.slug}`}
                    className="rounded-md border border-border bg-background px-2.5 py-1 text-xs text-foreground transition hover:border-primary hover:text-primary"
                  >
                    {preset.examName} ({preset.category})
                  </Link>
                ))}
              </div>
            </div>

            {streams.map((stream) => {
              const streamTools = TOOLS.filter((t) => getToolStream(t) === stream);
              if (streamTools.length === 0) return null;
              return (
                <div key={stream}>
                  <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {stream} ({streamTools.length})
                  </h2>
                  <div className="flex flex-wrap gap-1.5">
                    {streamTools.map((tool) => (
                      <Link
                        key={tool.id}
                        href={tool.href}
                        className="rounded-md border border-border bg-background px-2.5 py-1 text-xs text-muted-foreground transition hover:border-primary hover:text-foreground"
                      >
                        {tool.title}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </details>
      </section>
    </div>
  );
}
