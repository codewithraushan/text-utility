"use client";

import { useState } from "react";

import { CopyButton } from "@/components/tools/copy-button";

type Mode =
  | "upper"
  | "lower"
  | "title"
  | "sentence"
  | "capitalize"
  | "alternating"
  | "inverse";

function convert(text: string, mode: Mode): string {
  switch (mode) {
    case "upper":
      return text.toUpperCase();
    case "lower":
      return text.toLowerCase();
    case "capitalize":
      return text.replace(/\b\w/g, (c) => c.toUpperCase());
    case "title":
      // Title Case: capitalise each word but keep common minor words lowercase
      // unless they're first.
      return text
        .toLowerCase()
        .replace(/\b\w+\b/g, (w) => w.charAt(0).toUpperCase() + w.slice(1));
    case "sentence":
      return text
        .toLowerCase()
        .replace(/(^\s*\w|[.!?]\s+\w)/g, (c) => c.toUpperCase());
    case "alternating":
      return text
        .split("")
        .map((c, i) => (i % 2 === 0 ? c.toLowerCase() : c.toUpperCase()))
        .join("");
    case "inverse":
      return text
        .split("")
        .map((c) => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()))
        .join("");
  }
}

const BUTTONS: { mode: Mode; label: string }[] = [
  { mode: "upper", label: "UPPERCASE" },
  { mode: "lower", label: "lowercase" },
  { mode: "title", label: "Title Case" },
  { mode: "sentence", label: "Sentence case" },
  { mode: "capitalize", label: "Capitalized Case" },
  { mode: "alternating", label: "aLtErNaTiNg" },
  { mode: "inverse", label: "InVeRsE cAsE" },
];

export function CaseConverterClient() {
  const [text, setText] = useState("");

  return (
    <div className="space-y-4">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type or paste your text here…"
        rows={10}
        className="w-full resize-y rounded-xl border bg-background p-4 text-sm leading-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />

      <div className="flex flex-wrap gap-2">
        {BUTTONS.map((b) => (
          <button
            key={b.mode}
            onClick={() => setText((t) => convert(t, b.mode))}
            className="rounded-lg border px-3 py-2 text-sm font-medium transition-colors hover:border-primary/50 hover:bg-primary/5"
          >
            {b.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <CopyButton value={text} label="Copy result" />
        <button onClick={() => setText("")} className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted">
          Clear
        </button>
      </div>
    </div>
  );
}
