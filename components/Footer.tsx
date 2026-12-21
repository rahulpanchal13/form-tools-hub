"use client";

import Link from "next/link";
import { EXAM_PRESETS } from "@/lib/presets";
import { TOOLS } from "@/lib/tools";
import { useLanguage } from "@/components/LanguageProvider";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-16 border-t border-border bg-muted/40 text-muted-foreground">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <h3 className="text-base font-bold text-foreground">FormSeva Hub</h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            {t.footerDesc}
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
            {t.footerPopular}
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            {TOOLS.slice(0, 5).map((tool) => (
              <li key={tool.id}>
                <Link href={tool.href} className="hover:text-foreground">
                  {t.tools[tool.id]?.title ?? tool.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
            {t.footerPresets}
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            {EXAM_PRESETS.slice(0, 5).map((preset) => (
              <li key={preset.slug}>
                <Link href={`/presets/${preset.slug}`} className="hover:text-foreground">
                  {preset.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border px-4 py-4 text-center text-xs text-muted-foreground">
        © 2026 FormSeva Hub. All processing happens locally in your browser.
        Not affiliated with any government body.
      </div>
    </footer>
  );
}
