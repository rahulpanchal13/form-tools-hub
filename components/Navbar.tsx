"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { useTheme } from "@/components/ThemeProvider";
import { InstallAppButton } from "@/components/InstallAppButton";
import { Lang } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const LANGUAGE_OPTIONS: { code: Lang; flag: string; label: string }[] = [
  { code: "en", flag: "🇺🇸", label: "English" },
  { code: "gu", flag: "🇮🇳", label: "ગુજરાતી" },
  { code: "hi", flag: "🇮🇳", label: "हिन्दी" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const currentLang = LANGUAGE_OPTIONS.find((l) => l.code === lang) ?? LANGUAGE_OPTIONS[0];

  useEffect(() => {
    const onPopState = () => {
      try {
        sessionStorage.setItem("abhyas_back_nav", "1");
      } catch {
        // ignore
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navLinks = [
    { href: "/", label: t.navAllTools },
    { href: "/tools/photo-resizer", label: t.navPhotoSign },
    { href: "/tools/pdf-merger", label: t.navPdfMerger },
    { href: "/tools/percentage-cgpa", label: "CGPA Calc" },
    { href: "/presets", label: t.navPresets },
    { href: "/blog", label: "Guides" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 128 128"
            fill="none"
            className="h-9 w-9 shrink-0 rounded-lg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="navLogoGrad" x1="0" y1="0" x2="128" y2="128" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#4f46e5" />
                <stop offset="100%" stopColor="#312e81" />
              </linearGradient>
            </defs>
            <rect width="128" height="128" rx="28" fill="url(#navLogoGrad)" />
            <path d="M64 20L36 33l28 13 28-13-28-13z" fill="#fbbf24" />
            <path d="M88 35v15" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
            <circle cx="88" cy="52" r="3" fill="#fbbf24" />
            <path d="M64 42L34 102h15l6.5-14h17L79 102h15L64 42zm-3.2 33l3.2-7.5 3.2 7.5h-6.4z" fill="#ffffff" />
            <rect x="52" y="75" width="24" height="6" rx="3" fill="#10b981" />
          </svg>
          <div className="min-w-0">
            <span className="block truncate text-[15px] font-bold leading-tight text-foreground">
              AbhyasTools
            </span>
            <span className="hidden text-[11px] font-medium text-muted-foreground sm:block">
              {t.brandSub}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-2.5 py-1.5 text-[13px] font-medium transition ${
                  active
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <InstallAppButton />
          </div>
          {/* shadcn DropdownMenu Language Selector */}
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-1.5">
                <Languages className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">{currentLang.label}</span>
                <span className="sm:hidden">{currentLang.code.toUpperCase()}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>Select Language</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup
                value={lang}
                onValueChange={(val) => setLang(val as Lang)}
              >
                {LANGUAGE_OPTIONS.map((opt) => (
                  <DropdownMenuRadioItem key={opt.code} value={opt.code}>
                    <span className="flex items-center gap-2">
                      <span aria-hidden="true">{opt.flag}</span>
                      <span>{opt.label}</span>
                    </span>
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Dark / Light Mode Toggle */}
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>

          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
