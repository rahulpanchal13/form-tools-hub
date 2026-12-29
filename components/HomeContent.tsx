"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2, History, Lock, Search, Star, X, Zap } from "lucide-react";
import { getToolStream, TOOL_STREAMS, TOOLS, ToolMeta, ToolStream } from "@/lib/tools";
import {
  DISPLAY_CATEGORIES,
  DisplayCategory,
  getDisplayCategory,
  getToolVisual,
} from "@/lib/toolIcons";
import { EXAM_PRESETS } from "@/lib/presets";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { useLanguage } from "@/components/LanguageProvider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const PAGE_SIZE = 16;

export function HomeContent() {
  const { lang, t } = useLanguage();
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<DisplayCategory>("All");
  const [selectedStream, setSelectedStream] = useState<"All Streams" | ToolStream>("All Streams");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const isRestoringRef = useRef(false);
  const didMountFilterRef = useRef(false);
  const pendingScrollYRef = useRef<number | null>(null);

  function saveHomeState(overrideScrollY?: number) {
    try {
      sessionStorage.setItem(
        "abhyas_home_state",
        JSON.stringify({
          query,
          selectedCategory,
          selectedStream,
          visibleCount,
          scrollY: overrideScrollY ?? window.scrollY,
        })
      );
    } catch {
      // ignore
    }
  }

  useEffect(() => {
    try {
      const saved = localStorage.getItem("formseva_fav_tools");
      if (saved) {
        const parsed = JSON.parse(saved) as string[];
        if (Array.isArray(parsed)) setFavorites(parsed);
      }
      const savedRecent = localStorage.getItem("formseva_recent_tools");
      if (savedRecent) {
        const parsedRecent = JSON.parse(savedRecent) as string[];
        if (Array.isArray(parsedRecent)) setRecentIds(parsedRecent);
      }
    } catch {
      // ignore
    }

    try {
      const navEntry = performance.getEntriesByType("navigation")[0] as
        | PerformanceNavigationTiming
        | undefined;
      const isBackNav =
        sessionStorage.getItem("abhyas_back_nav") === "1" ||
        navEntry?.type === "back_forward";
      sessionStorage.removeItem("abhyas_back_nav");

      if (isBackNav) {
        const raw = sessionStorage.getItem("abhyas_home_state");
        if (raw) {
          const parsed = JSON.parse(raw) as {
            query?: string;
            selectedCategory?: DisplayCategory;
            selectedStream?: "All Streams" | ToolStream;
            visibleCount?: number;
            scrollY?: number;
          };
          const filterChanged =
            (typeof parsed.query === "string" && parsed.query !== "") ||
            Boolean(parsed.selectedCategory && parsed.selectedCategory !== "All") ||
            Boolean(parsed.selectedStream && parsed.selectedStream !== "All Streams");
          isRestoringRef.current = filterChanged;
          if (typeof parsed.query === "string") setQuery(parsed.query);
          if (parsed.selectedCategory) setSelectedCategory(parsed.selectedCategory);
          if (parsed.selectedStream) setSelectedStream(parsed.selectedStream);
          if (typeof parsed.visibleCount === "number" && parsed.visibleCount > PAGE_SIZE) {
            setVisibleCount(parsed.visibleCount);
          }
          if (typeof parsed.scrollY === "number" && parsed.scrollY > 0) {
            pendingScrollYRef.current = parsed.scrollY;
          }
        }
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    const onScroll = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        saveHomeState(window.scrollY);
      }, 150);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  });

  function trackRecent(id: string) {
    saveHomeState(window.scrollY);
    setRecentIds((prev) => {
      const next = [id, ...prev.filter((item) => item !== id)].slice(0, 5);
      try {
        localStorage.setItem("formseva_recent_tools", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  function toggleFavorite(id: string, e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem("formseva_fav_tools", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  const pinnedTools = useMemo(
    () => TOOLS.filter((tool) => favorites.includes(tool.id)),
    [favorites]
  );

  const recentTools = useMemo(
    () =>
      recentIds
        .map((id) => TOOLS.find((tool) => tool.id === id))
        .filter((tool): tool is ToolMeta => Boolean(tool)),
    [recentIds]
  );

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      const displayCat = getDisplayCategory(tool);
      if (selectedCategory !== "All" && displayCat !== selectedCategory) {
        return false;
      }
      if (selectedStream !== "All Streams" && getToolStream(tool) !== selectedStream) {
        return false;
      }
      if (!q) return true;
      const tr = t.tools[tool.id];
      const haystack = [
        tool.title,
        tool.description,
        tool.gujaratiHint,
        tool.category,
        displayCat,
        tr?.title ?? "",
        tr?.hint ?? "",
        tr?.desc ?? "",
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, selectedCategory, selectedStream, t.tools]);

  useEffect(() => {
    if (!didMountFilterRef.current) {
      didMountFilterRef.current = true;
      return;
    }
    if (isRestoringRef.current) {
      isRestoringRef.current = false;
      return;
    }
    setVisibleCount(PAGE_SIZE);
  }, [query, selectedCategory, selectedStream]);

  const popularTools = useMemo(() => TOOLS.slice(0, 8), []);
  const hasSearchQuery = query.trim().length > 0;
  const isDefaultBrowse =
    !hasSearchQuery &&
    selectedCategory === "All" &&
    selectedStream === "All Streams";

  const orderedTools = useMemo(() => {
    if (!isDefaultBrowse) return filteredTools;
    const popularIds = new Set(popularTools.map((item) => item.id));
    return [
      ...filteredTools.filter((item) => !popularIds.has(item.id)),
      ...filteredTools.filter((item) => popularIds.has(item.id)),
    ];
  }, [filteredTools, isDefaultBrowse, popularTools]);

  const visibleTools = useMemo(
    () => orderedTools.slice(0, visibleCount),
    [orderedTools, visibleCount]
  );

  useEffect(() => {
    const targetY = pendingScrollYRef.current;
    if (targetY === null) return;
    const raf1 = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        window.scrollTo({ top: targetY, behavior: "instant" });
        pendingScrollYRef.current = null;
      });
    });
    return () => cancelAnimationFrame(raf1);
  }, [visibleTools.length]);

  const hasMore = visibleCount < filteredTools.length;

  useEffect(() => {
    if (!hasMore) return;
    const el = loadMoreRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((prev) =>
            Math.min(filteredTools.length, prev + PAGE_SIZE)
          );
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, filteredTools.length]);

  return (
    <>
      {/* 1. Heading & Large Tool Search (Centered) */}
      <Card className="px-4 py-7 text-center sm:px-8 sm:py-10">
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
          <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-0.5 font-bold text-primary">
            {TOOLS.length} Tools Live
          </span>
        </div>

        <h1 className="mx-auto mt-3 max-w-3xl text-2xl font-bold leading-snug text-foreground sm:text-4xl">
          {t.heroTitle}
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t.heroDesc}
        </p>

        {/* Large Tool Search Box */}
        <div className="relative mx-auto mt-6 max-w-2xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools"
            className="h-12 rounded-xl pl-11 pr-10 text-base shadow-xs"
            aria-label="Search tools"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label="Clear search"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
      </Card>

      {/* 2. Exam Buttons (hidden during active search so results stay near search box) */}
      {!hasSearchQuery && (
        <section aria-label="Quick Exam Presets">
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {t.quickPresets}
          </p>
          <div className="flex flex-wrap gap-2">
            {EXAM_PRESETS.slice(0, 7).map((preset) => (
              <Button key={preset.slug} variant="outline" size="sm" asChild>
                <Link href={`/presets/${preset.slug}`}>{preset.shortName}</Link>
              </Button>
            ))}
            <Button variant="outline" size="sm" asChild>
              <Link href="/exams/ojas">
                {lang === "gu" ? "OJAS પરીક્ષા હબ" : lang === "hi" ? "OJAS परीक्षा हब" : "OJAS Exam Hub"}
              </Link>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link href="/exams/ojas/kit">
                {lang === "gu" ? "OJAS ફોર્મ કિટ" : lang === "hi" ? "OJAS फॉर्म किट" : "OJAS Form Kit"}
              </Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/presets">{t.viewAllPresets}</Link>
            </Button>
          </div>
        </section>
      )}

      {!hasSearchQuery && <AdSlot variant="banner" />}

      {/* 3. Recently Used */}
      {!hasSearchQuery && recentTools.length > 0 && (
        <section>
          <div className="mb-2.5 flex items-center gap-2">
            <History className="h-4 w-4 text-primary" />
            <h2 className="text-sm font-bold text-foreground">Recently Used</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {recentTools.map((tool) => {
              const tr = t.tools[tool.id];
              return (
                <Link key={tool.id} href={tool.href}>
                  <Button type="button" size="sm" variant="secondary">
                    {tr?.title ?? tool.title}
                  </Button>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Pinned Favorite Tools */}
      {!hasSearchQuery && pinnedTools.length > 0 && (
        <section>
          <h2 className="mb-3 flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-muted-foreground">
            <Star className="h-4 w-4 fill-amber-400 text-amber-500" />
            {t.pinnedToolsTitle}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {pinnedTools.map((tool) => {
              const tr = t.tools[tool.id];
              return (
                <Link key={tool.id} href={tool.href} className="group block">
                  <Card className="flex items-center justify-between gap-2 p-3.5 transition hover:border-foreground/40">
                    <span className="truncate text-sm font-semibold text-foreground group-hover:underline">
                      {tr?.title ?? tool.title}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => toggleFavorite(tool.id, e)}
                      aria-label="Unpin tool"
                      className="shrink-0 text-amber-500 hover:opacity-75"
                    >
                      <Star className="h-4 w-4 fill-amber-400" />
                    </button>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* 4. 8 Popular Tools */}
      {isDefaultBrowse && (
        <section aria-label="Popular Tools">
          <div className="mb-4">
            <h2 className="text-lg font-bold text-foreground sm:text-xl">
              Popular Tools
            </h2>
            <p className="mt-0.5 text-[13px] text-muted-foreground sm:text-sm">
              Most used exam photo, PDF &amp; student calculators.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {popularTools.map((tool) => {
              const tr = t.tools[tool.id];
              const isFav = favorites.includes(tool.id);
              const { Icon, badgeClass } = getToolVisual(tool);
              return (
                <Link
                  key={tool.id}
                  href={tool.href}
                  onClick={() => trackRecent(tool.id)}
                  className="group block h-full"
                >
                  <Card className="flex h-full flex-col justify-between transition hover:border-foreground/40 hover:shadow-md">
                    <CardHeader className="p-4">
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${badgeClass}`}
                        >
                          <Icon className="h-4.5 w-4.5" />
                        </div>
                        <button
                          type="button"
                          onClick={(e) => toggleFavorite(tool.id, e)}
                          aria-label={isFav ? "Unpin tool" : "Pin tool"}
                          title={isFav ? "Unpin from top" : "Pin to top"}
                          className="rounded p-1 text-muted-foreground transition hover:bg-muted hover:text-amber-500"
                        >
                          <Star
                            className={`h-4 w-4 ${
                              isFav ? "fill-amber-400 text-amber-500" : ""
                            }`}
                          />
                        </button>
                      </div>
                      <CardTitle className="text-[15px] font-bold leading-snug text-foreground group-hover:underline">
                        {tr?.title ?? tool.title}
                      </CardTitle>
                      <p className="mt-1 line-clamp-2 text-xs leading-snug text-muted-foreground">
                        {tr?.hint ?? tool.gujaratiHint}
                      </p>
                    </CardHeader>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* 5. Categories & All Tools */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-foreground sm:text-xl">
            {t.allToolsTitle}{" "}
            <span className="text-sm font-semibold text-primary">
              ({filteredTools.length})
            </span>
          </h2>
          <p className="mt-0.5 text-[13px] text-muted-foreground sm:text-sm">
            {t.allToolsSub}
          </p>
        </div>

        {/* Category Filter Tabs (single-line horizontal scroll on mobile) */}
        <div className="mb-3 flex flex-nowrap gap-2 overflow-x-auto pb-1.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {DISPLAY_CATEGORIES.map((cat) => {
            const count =
              cat === "All"
                ? TOOLS.length
                : TOOLS.filter((item) => getDisplayCategory(item) === cat).length;
            return (
              <Button
                key={cat}
                type="button"
                size="sm"
                className="shrink-0"
                variant={selectedCategory === cat ? "default" : "outline"}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat} ({count})
              </Button>
            );
          })}
        </div>

        {/* Stream-wise Filter Tabs */}
        <div className="mb-5 flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-1.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
          <span className="mr-1 shrink-0 text-xs font-semibold text-muted-foreground">Stream:</span>
          {TOOL_STREAMS.map((st) => {
            const count =
              st === "All Streams"
                ? TOOLS.length
                : TOOLS.filter((item) => getToolStream(item) === st).length;
            return (
              <Button
                key={st}
                type="button"
                size="sm"
                variant={selectedStream === st ? "secondary" : "ghost"}
                className="h-7 shrink-0 px-2.5 text-xs"
                onClick={() => setSelectedStream(st)}
              >
                {st} ({count})
              </Button>
            );
          })}
        </div>

        {filteredTools.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-sm text-muted-foreground">
              No tools matched &ldquo;{query}&rdquo;.
            </p>
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="mt-3"
              onClick={() => {
                setQuery("");
                setSelectedCategory("All");
                setSelectedStream("All Streams");
              }}
            >
              Show All Tools
            </Button>
          </Card>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {visibleTools.map((tool) => {
                const tr = t.tools[tool.id];
                const isFav = favorites.includes(tool.id);
                const { Icon, badgeClass, displayCategory } = getToolVisual(tool);
                return (
                  <Link
                    key={tool.id}
                    href={tool.href}
                    onClick={() => trackRecent(tool.id)}
                    className="group block h-full"
                  >
                    <Card className="flex h-full flex-col justify-between transition hover:border-foreground/40 hover:shadow-md">
                      <CardHeader className="p-4">
                        <div className="mb-2 flex items-center justify-between gap-2">
                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${badgeClass}`}
                          >
                            <Icon className="h-4.5 w-4.5" />
                          </div>
                          <div className="flex items-center gap-1">
                            <span className="max-w-[120px] truncate text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                              {displayCategory}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => toggleFavorite(tool.id, e)}
                              aria-label={isFav ? "Unpin tool" : "Pin tool"}
                              title={isFav ? "Unpin from top" : "Pin to top"}
                              className="rounded p-1 text-muted-foreground transition hover:bg-muted hover:text-amber-500"
                            >
                              <Star
                                className={`h-4 w-4 ${
                                  isFav ? "fill-amber-400 text-amber-500" : ""
                                }`}
                              />
                            </button>
                          </div>
                        </div>
                        <CardTitle className="text-[15px] font-bold leading-snug text-foreground group-hover:underline">
                          {tr?.title ?? tool.title}
                        </CardTitle>
                        <p className="mt-1 line-clamp-2 text-xs leading-snug text-muted-foreground">
                          {tr?.hint ?? tool.gujaratiHint}
                        </p>
                      </CardHeader>
                    </Card>
                  </Link>
                );
              })}
            </div>

            <div
              ref={loadMoreRef}
              className="mt-6 flex flex-col items-center justify-center gap-2 text-center"
            >
              <p className="text-xs text-muted-foreground">
                Showing {visibleTools.length} of {filteredTools.length} tools
              </p>
              {hasMore && (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    setVisibleCount((prev) =>
                      Math.min(filteredTools.length, prev + PAGE_SIZE)
                    )
                  }
                >
                  Load More Tools ({filteredTools.length - visibleTools.length} more)
                </Button>
              )}
            </div>
          </>
        )}
      </section>

      {/* Practical Highlights */}
      <Card>
        <CardContent className="grid gap-4 p-5 md:grid-cols-3 sm:p-6">
          <div className="flex items-start gap-3">
            <Lock className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <h3 className="text-sm font-semibold text-foreground">{t.trust1Title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {t.trust1Desc}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Zap className="mt-0.5 h-5 w-5 shrink-0 text-foreground" />
            <div>
              <h3 className="text-sm font-semibold text-foreground">{t.trust2Title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {t.trust2Desc}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-foreground" />
            <div>
              <h3 className="text-sm font-semibold text-foreground">{t.trust3Title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {t.trust3Desc}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Exam Size Reference Table */}
      <Card>
        <CardHeader className="sm:px-6 sm:pt-6">
          <CardTitle className="text-lg font-bold">{t.sizeChartTitle}</CardTitle>
          <CardDescription>{t.sizeChartSub}</CardDescription>
        </CardHeader>
        <CardContent className="sm:px-6 sm:pb-6">
          <Table className="min-w-[540px]">
            <TableHeader>
              <TableRow>
                <TableHead>Exam / Portal</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Dimensions</TableHead>
                <TableHead>File Size</TableHead>
                <TableHead>Quick Tool</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {EXAM_PRESETS.map((p) => (
                <TableRow key={p.slug}>
                  <TableCell className="font-medium text-foreground">
                    <div>{p.examName}</div>
                    {p.liveCapture && (
                      <div className="mt-0.5 text-[11px] font-normal text-amber-700 dark:text-amber-300">
                        Live capture in the form; upload only if the notice asks.
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{p.category}</TableCell>
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    {p.widthPx} × {p.heightPx} px
                  </TableCell>
                  <TableCell className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    {p.minKb}–{p.maxKb} KB
                  </TableCell>
                  <TableCell>
                    <Link
                      href={`/presets/${p.slug}`}
                      className="text-xs font-semibold text-foreground underline-offset-4 hover:underline"
                    >
                      {t.resizeNow}
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <SeoContentSection
        title={t.homeGuideTitle}
        steps={t.homeGuideSteps}
        faqs={t.homeFaqs}
        relatedLinks={[
          { href: "/tools/photo-resizer", label: t.tools["photo-resizer"]?.title ?? "Photo & Sign Resizer" },
          { href: "/presets/ojas-photo-resizer", label: "OJAS 10–15KB Photo" },
          { href: "/presets/ssc-photo-resizer", label: "SSC 20–50KB Photo" },
          { href: "/tools/date-on-photo", label: t.tools["date-on-photo"]?.title ?? "Date on Photo (DOP)" },
          { href: "/tools/pdf-merger", label: t.tools["pdf-merger"]?.title ?? "PDF Merger" },
          { href: "/tools/age-calculator", label: t.tools["age-calculator"]?.title ?? "Exam Age Calculator" },
        ]}
      />
    </>
  );
}
