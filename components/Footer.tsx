"use client";

import Link from "next/link";
import { EXAM_PRESETS } from "@/lib/presets";
import { TOOLS } from "@/lib/tools";
import { useLanguage } from "@/components/LanguageProvider";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <h3 className="text-lg font-bold text-white">FormSeva Hub</h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
            {t.footerDesc}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
            {t.footerPopular}
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            {TOOLS.slice(0, 5).map((tool) => (
              <li key={tool.id}>
                <Link href={tool.href} className="hover:text-white">
                  {t.tools[tool.id]?.title ?? tool.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
            {t.footerPresets}
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            {EXAM_PRESETS.slice(0, 5).map((preset) => (
              <li key={preset.slug}>
                <Link href={`/presets/${preset.slug}`} className="hover:text-white">
                  {preset.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 px-4 py-4 text-center text-xs text-slate-500">
        © 2026 FormSeva Hub. All processing happens locally in your browser.
        Not affiliated with any government body.
      </div>
    </footer>
  );
}
