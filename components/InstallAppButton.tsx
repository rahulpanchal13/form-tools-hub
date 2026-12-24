"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function InstallAppButton({
  className = "",
  showLabelOnMobile = false,
}: {
  className?: string;
  showLabelOnMobile?: boolean;
}) {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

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

  if (isInstalled) return null;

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
