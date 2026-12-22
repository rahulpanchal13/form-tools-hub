"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Eye, EyeOff, ShieldCheck, XCircle } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function PasswordStrengthPage() {
  const [password, setPassword] = useState("Exam@2026#Hub");
  const [show, setShow] = useState(true);

  const analysis = useMemo(() => {
    const checks = [
      { label: "At least 8 characters", ok: password.length >= 8 },
      { label: "Uppercase letter (A–Z)", ok: /[A-Z]/.test(password) },
      { label: "Lowercase letter (a–z)", ok: /[a-z]/.test(password) },
      { label: "Number (0–9)", ok: /\d/.test(password) },
      { label: "Special symbol (@#$!&*...)", ok: /[^A-Za-z0-9]/.test(password) },
      {
        label: "No common weak sequence (1234 / password / qwerty)",
        ok:
          password.length > 0 &&
          !/(1234|password|qwerty|abc123|admin)/i.test(password),
      },
    ];

    const score = checks.filter((c) => c.ok).length;
    let rating = "Weak";
    if (score >= 6 && password.length >= 10) rating = "Very Strong";
    else if (score >= 5) rating = "Strong";
    else if (score >= 3) rating = "Moderate";

    return { checks, score, rating };
  }, [password]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Exam Portal Password Strength Checker
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Check if your password meets strict OJAS, SSC, UPSC, and NTA portal
          security rules — 100% offline in your browser.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="flex items-center gap-2 text-base">
            <ShieldCheck className="h-4 w-4 text-primary" />
            Test Password ({analysis.score} / 6 checks)
          </CardTitle>
          <Badge
            variant={
              analysis.score >= 5
                ? "default"
                : analysis.score >= 3
                ? "secondary"
                : "destructive"
            }
          >
            {analysis.rating}
          </Badge>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              type={show ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Type a password to test..."
              className="font-mono"
            />
            <Button
              type="button"
              size="icon"
              variant="outline"
              onClick={() => setShow((s) => !s)}
              aria-label={show ? "Hide password" : "Show password"}
            >
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            {analysis.checks.map((c) => (
              <div
                key={c.label}
                className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs"
              >
                {c.ok ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                ) : (
                  <XCircle className="h-4 w-4 shrink-0 text-muted-foreground" />
                )}
                <span className={c.ok ? "font-medium text-foreground" : "text-muted-foreground"}>
                  {c.label}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="password-strength"
        title="How to Check Exam Portal Password Strength"
        steps={[
          "Type a password you plan to use for an exam or college portal.",
          "Verify all 6 security rules (Length, Uppercase, Lowercase, Number, Symbol, No weak patterns).",
          "Need a fresh password? Try our Exam Portal Password Generator.",
        ]}
        faqs={[
          {
            question: "Is my typed password sent over the internet?",
            answer:
              "Never. All checks run 100% locally in your browser with zero network requests.",
          },
          {
            question: "What password length is recommended for exam portals?",
            answer: "10 to 14 characters with mixed symbols and numbers is ideal.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/password-generator", label: "Password Generator" },
          { href: "/tools/application-tracker", label: "Application Tracker" },
          { href: "/tools/exif-privacy-remover", label: "EXIF Privacy Remover" },
        ]}
      />
    </div>
  );
}
