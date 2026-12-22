"use client";

import { useState } from "react";
import { Radio, Volume2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const CHAR_TO_MORSE: Record<string, string> = {
  A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.",
  H: "....", I: "..", J: ".---", K: "-.-", L: ".-..", M: "--", N: "-.",
  O: "---", P: ".--.", Q: "--.-", R: ".-.", S: "...", T: "-", U: "..-",
  V: "...-", W: ".--", X: "-..-", Y: "-.--", Z: "--..",
  "0": "-----", "1": ".----", "2": "..---", "3": "...--", "4": "....-",
  "5": ".....", "6": "-....", "7": "--...", "8": "---..", "9": "----.",
};

const MORSE_TO_CHAR: Record<string, string> = Object.fromEntries(
  Object.entries(CHAR_TO_MORSE).map(([k, v]) => [v, k])
);

function encodeMorse(text: string): string {
  return text
    .toUpperCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) =>
      Array.from(word)
        .map((ch) => CHAR_TO_MORSE[ch] || "")
        .filter(Boolean)
        .join(" ")
    )
    .join(" / ");
}

function decodeMorse(morse: string): string {
  return morse
    .trim()
    .split(/\s*\/\s*/)
    .map((word) =>
      word
        .trim()
        .split(/\s+/)
        .map((sym) => MORSE_TO_CHAR[sym] || "")
        .join("")
    )
    .join(" ");
}

export default function MorseCodePage() {
  const [text, setText] = useState("SOS STUDENT");
  const [morse, setMorse] = useState("... --- ... / ... - ..- -.. . -. -");
  const [playing, setPlaying] = useState(false);

  function handleTextChange(val: string) {
    setText(val);
    setMorse(encodeMorse(val));
  }

  function handleMorseChange(val: string) {
    setMorse(val);
    setText(decodeMorse(val));
  }

  async function playBeep() {
    if (!morse.trim() || playing) return;
    setPlaying(true);
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      const dot = 0.08;
      let t = ctx.currentTime;

      for (const ch of morse) {
        if (ch === "." || ch === "-") {
          const dur = ch === "." ? dot : dot * 3;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.frequency.value = 650;
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + dur);
          t += dur + dot;
        } else if (ch === " ") {
          t += dot * 2;
        } else if (ch === "/") {
          t += dot * 4;
        }
      }
      const totalMs = Math.max(300, (t - ctx.currentTime) * 1000);
      setTimeout(() => {
        ctx.close();
        setPlaying(false);
      }, totalMs);
    } catch {
      setPlaying(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Morse Code Translator with Audio Beep
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Convert English text and numbers to International Morse Code and play
          the audio signal directly in your browser.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="flex items-center gap-2 text-base">
            <Radio className="h-4 w-4 text-primary" />
            Text ↔ Morse Translator
          </CardTitle>
          <Button
            type="button"
            size="sm"
            onClick={playBeep}
            disabled={playing || !morse.trim()}
          >
            <Volume2 className="h-4 w-4" />
            {playing ? "Playing..." : "Play Morse Audio"}
          </Button>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="mc-text">Plain Text (A–Z, 0–9)</Label>
            <Textarea
              id="mc-text"
              rows={5}
              value={text}
              onChange={(e) => handleTextChange(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="mc-morse">Morse Code (. - and / for space)</Label>
            <Textarea
              id="mc-morse"
              rows={5}
              value={morse}
              onChange={(e) => handleMorseChange(e.target.value)}
              className="font-mono"
            />
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="morse-code"
        title="How to Translate & Play Morse Code"
        steps={[
          "Type any English text or numbers in the Plain Text box to encode into Morse Code.",
          "Or paste Morse symbols (dots . , dashes - , and / between words) to decode back to text.",
          "Click Play Morse Audio to hear the standard 650 Hz dot-dash signal.",
        ]}
        faqs={[
          {
            question: "How are words separated in Morse Code?",
            answer:
              "Letters are separated by a single space, and words are separated by a forward slash (/).",
          },
          {
            question: "Does audio playback require any external files?",
            answer:
              "No, it generates clean sine-wave tones using your browser's Web Audio API.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/ascii-converter", label: "ASCII & Binary Text" },
          { href: "/tools/base-converter", label: "Binary / Hex Converter" },
          { href: "/tools/resistor-ohms-calculator", label: "Resistor & Ohm's Law" },
        ]}
      />
    </div>
  );
}
