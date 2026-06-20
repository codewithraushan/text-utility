"use client";

import { useMemo, useState } from "react";

import { CopyButton } from "@/components/tools/copy-button";

export function RemoveDuplicateLinesClient() {
  const [text, setText] = useState("");
  const [ignoreCase, setIgnoreCase] = useState(false);
  const [trim, setTrim] = useState(true);
  const [removeBlank, setRemoveBlank] = useState(false);
  const [sort, setSort] = useState(false);

  const { output, removed } = useMemo(() => {
    const lines = text.split("\n");
    const seen = new Set<string>();
    const result: string[] = [];
    for (const raw of lines) {
      const line = trim ? raw.trim() : raw;
      if (removeBlank && line.trim() === "") continue;
      const key = ignoreCase ? line.toLowerCase() : line;
      if (seen.has(key)) continue;
      seen.add(key);
      result.push(line);
    }
    if (sort) result.sort((a, b) => a.localeCompare(b));
    const total = text === "" ? 0 : lines.length;
    return { output: result.join("\n"), removed: total - result.length };
  }, [text, ignoreCase, trim, removeBlank, sort]);

  return (
    <div className="space-y-4">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste your list here, one item per line…"
        rows={9}
        className="w-full resize-y rounded-xl border bg-background p-4 text-sm leading-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />

      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
        <label className="flex items-center gap-2"><input type="checkbox" checked={trim} onChange={(e) => setTrim(e.target.checked)} /> Trim spaces</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={ignoreCase} onChange={(e) => setIgnoreCase(e.target.checked)} /> Ignore case</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={removeBlank} onChange={(e) => setRemoveBlank(e.target.checked)} /> Remove blank lines</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={sort} onChange={(e) => setSort(e.target.checked)} /> Sort A–Z</label>
      </div>

      <div className="rounded-xl border bg-muted/30 p-1">
        <textarea
          value={output}
          readOnly
          rows={9}
          placeholder="Result will appear here…"
          className="w-full resize-y rounded-lg bg-transparent p-3 text-sm leading-6 focus-visible:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <CopyButton value={output} label="Copy result" />
        <button onClick={() => setText("")} className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted">Clear</button>
        <span className="text-sm text-muted-foreground">{removed > 0 ? `${removed} duplicate ${removed === 1 ? "line" : "lines"} removed` : "No duplicates removed"}</span>
      </div>
    </div>
  );
}
