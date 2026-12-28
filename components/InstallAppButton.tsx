"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Download, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_KEY = "abhyas_install_dismissed";

export function InstallAppButton({
  className = "",
  showLabelOnMobile = false,
  closable = false,
}: {
  className?: string;
  showLabelOnMobile?: boolean;
  closable?: boolean;
}) {
  const pathname = usePathname();
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (closable) {
      try {
        if (localStorage.getItem(DISMISS_KEY) === "1") {
          setDismissed(true);
        }
      } catch {
        // ignore
      }
    }

    if (window.matchMedia("(display-mode: standalone)").matches) {
      setIsInstalled(true);
      return;
    }

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Ignore SW registration error in unsupported contexts
      });
    }

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  if (isInstalled || (closable && dismissed)) return null;

  function handleDismiss() {
    setDismissed(true);
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // ignore
    }
  }

  async function handleInstall() {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") {
        setDeferredPrompt(null);
      }
      return;
    }

    alert(
      "To install AbhyasTools App:\n• On Chrome/Edge (PC): Click the Install icon in the right side of the address bar, or Menu (⋮) → Cast, save, and share → Install AbhyasTools.\n• On Mobile: Tap Browser Menu (⋮) or Share → Add to Home screen."
    );
  }

  if (closable && pathname === "/exams/ojas/kit") {
    return null;
  }

  if (closable && pathname === "/exams/ojas/kit") {
    return null;
  }

  if (closable) {
    return (
      <div
        className={`inline-flex items-center gap-1 rounded-full border border-primary/35 bg-background/95 py-1 pl-2.5 pr-1.5 text-xs font-semibold text-primary shadow-md backdrop-blur ${className}`}
      >
        <button
          type="button"
          onClick={handleInstall}
          className="inline-flex items-center gap-1.5 hover:opacity-85"
          title="Install AbhyasTools App"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Install</span>
        </button>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Close install prompt"
          title="Hide"
          className="ml-0.5 rounded-full p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  return (
    <Button
      type="button"
      size="sm"
      variant="outline"
      onClick={handleInstall}
      className={`gap-1.5 border-primary/40 text-primary hover:bg-primary/10 ${className}`}
      title="Install AbhyasTools App"
    >
      <Download className="h-3.5 w-3.5" />
      <span className={showLabelOnMobile ? "inline" : "hidden sm:inline"}>Install App</span>
    </Button>
  );
}
