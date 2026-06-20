"use client";

import { useMemo, useState } from "react";

const WORDS_PER_MIN = 200;
const SPEAK_PER_MIN = 130;

function formatTime(minutes: number): string {
  if (minutes < 1) return "< 1 min";
  const m = Math.round(minutes);
  return `${m} min`;
}

export function WordCounterClient() {
  const [text, setText] = useState("");

  const stats = useMemo(() => {
    const chars = text.length;
    const charsNoSpaces = text.replace(/\s/g, "").length;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const sentences = text.trim() ? (text.match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g) || []).length : 0;
    const paragraphs = text.trim() ? text.split(/\n{2,}/).filter((p) => p.trim()).length : 0;
    const lines = text === "" ? 0 : text.split(/\n/).length;
    return {
      words,
      chars,
      charsNoSpaces,
      sentences,
      paragraphs,
      lines,
      reading: words / WORDS_PER_MIN,
      speaking: words / SPEAK_PER_MIN,
    };
  }, [text]);

  const cards = [
    { label: "Words", value: stats.words },
    { label: "Characters", value: stats.chars },
    { label: "Characters (no spaces)", value: stats.charsNoSpaces },
    { label: "Sentences", value: stats.sentences },
    { label: "Paragraphs", value: stats.paragraphs },
    { label: "Lines", value: stats.lines },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {cards.map((c) => (
          <div key={c.label} className="rounded-xl border bg-background p-4 text-center">
            <p className="text-2xl font-extrabold tabular-nums text-primary">{c.value.toLocaleString()}</p>
            <p className="mt-1 text-xs text-muted-foreground">{c.label}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
        <span>Reading time: <strong className="text-foreground">{formatTime(stats.reading)}</strong></span>
        <span>·</span>
        <span>Speaking time: <strong className="text-foreground">{formatTime(stats.speaking)}</strong></span>
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Start typing or paste your text here…"
        rows={12}
        className="w-full resize-y rounded-xl border bg-background p-4 text-sm leading-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />

      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => setText("")}
          className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
