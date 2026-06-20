"use client";

import { useMemo, useState } from "react";

import { CopyButton } from "@/components/tools/copy-button";

type SortMode = "az" | "za" | "lenAsc" | "lenDesc" | "numAsc" | "numDesc" | "reverse" | "shuffle";

const MODES: { key: SortMode; label: string }[] = [
  { key: "az", label: "A → Z" },
  { key: "za", label: "Z → A" },
  { key: "numAsc", label: "Numeric ↑" },
  { key: "numDesc", label: "Numeric ↓" },
  { key: "lenAsc", label: "Length ↑" },
  { key: "lenDesc", label: "Length ↓" },
  { key: "reverse", label: "Reverse" },
  { key: "shuffle", label: "Shuffle" },
];

// Deterministic-ish shuffle seeded by content so it doesn't need Math.random at
// module scope; re-running reshuffles because the seed advances per click.
function shuffle<T>(arr: T[], seed: number): T[] {
  const a = [...arr];
  let s = seed || 1;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    const j = s % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function SortTextClient() {
  const [text, setText] = useState("");
  const [mode, setMode] = useState<SortMode>("az");
  const [ignoreCase, setIgnoreCase] = useState(true);
  const [removeBlank, setRemoveBlank] = useState(true);
  const [removeDups, setRemoveDups] = useState(false);
  const [seed, setSeed] = useState(1);

  const output = useMemo(() => {
    let lines = text.split("\n");
    if (removeBlank) lines = lines.filter((l) => l.trim() !== "");
    if (removeDups) {
      const seen = new Set<string>();
      lines = lines.filter((l) => {
        const k = ignoreCase ? l.toLowerCase() : l;
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      });
    }
    const cmp = (a: string, b: string) =>
      ignoreCase ? a.toLowerCase().localeCompare(b.toLowerCase()) : a.localeCompare(b);
    switch (mode) {
      case "az": lines.sort(cmp); break;
      case "za": lines.sort((a, b) => cmp(b, a)); break;
      case "lenAsc": lines.sort((a, b) => a.length - b.length); break;
      case "lenDesc": lines.sort((a, b) => b.length - a.length); break;
      case "numAsc": lines.sort((a, b) => (parseFloat(a) || 0) - (parseFloat(b) || 0)); break;
      case "numDesc": lines.sort((a, b) => (parseFloat(b) || 0) - (parseFloat(a) || 0)); break;
      case "reverse": lines.reverse(); break;
      case "shuffle": lines = shuffle(lines, seed); break;
    }
    return lines.join("\n");
  }, [text, mode, ignoreCase, removeBlank, removeDups, seed]);

  return (
    <div className="space-y-4">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste your lines here…"
        rows={9}
        className="w-full resize-y rounded-xl border bg-background p-4 text-sm leading-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />

      <div className="flex flex-wrap gap-2">
        {MODES.map((m) => (
          <button
            key={m.key}
            onClick={() => { setMode(m.key); if (m.key === "shuffle") setSeed((s) => s + 7); }}
            className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${mode === m.key ? "border-primary bg-primary/10 text-primary" : "hover:bg-muted"}`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
        <label className="flex items-center gap-2"><input type="checkbox" checked={ignoreCase} onChange={(e) => setIgnoreCase(e.target.checked)} /> Ignore case</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={removeBlank} onChange={(e) => setRemoveBlank(e.target.checked)} /> Remove blank lines</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={removeDups} onChange={(e) => setRemoveDups(e.target.checked)} /> Remove duplicates</label>
      </div>

      <div className="rounded-xl border bg-muted/30 p-1">
        <textarea value={output} readOnly rows={9} placeholder="Sorted result…" className="w-full resize-y rounded-lg bg-transparent p-3 text-sm leading-6 focus-visible:outline-none" />
      </div>

      <div className="flex flex-wrap gap-3">
        <CopyButton value={output} label="Copy result" />
        <button onClick={() => setText("")} className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted">Clear</button>
      </div>
    </div>
  );
}
