"use client";

import { useMemo, useState } from "react";

import { CopyButton } from "@/components/tools/copy-button";

export function RemoveExtraSpacesClient() {
  const [text, setText] = useState("");
  const [collapseSpaces, setCollapseSpaces] = useState(true);
  const [trimLines, setTrimLines] = useState(true);
  const [removeBlank, setRemoveBlank] = useState(false);
  const [singleLine, setSingleLine] = useState(false);

  const output = useMemo(() => {
    let out = text;
    if (singleLine) {
      out = out.replace(/\s+/g, " ").trim();
      return out;
    }
    let lines = out.split("\n");
    if (collapseSpaces) lines = lines.map((l) => l.replace(/[^\S\n]+/g, " "));
    if (trimLines) lines = lines.map((l) => l.trim());
    if (removeBlank) lines = lines.filter((l) => l.trim() !== "");
    return lines.join("\n");
  }, [text, collapseSpaces, trimLines, removeBlank, singleLine]);

  return (
    <div className="space-y-4">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste messy text here…"
        rows={9}
        className="w-full resize-y rounded-xl border bg-background p-4 text-sm leading-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />

      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
        <label className="flex items-center gap-2"><input type="checkbox" checked={collapseSpaces} onChange={(e) => setCollapseSpaces(e.target.checked)} disabled={singleLine} /> Collapse multiple spaces</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={trimLines} onChange={(e) => setTrimLines(e.target.checked)} disabled={singleLine} /> Trim each line</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={removeBlank} onChange={(e) => setRemoveBlank(e.target.checked)} disabled={singleLine} /> Remove blank lines</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={singleLine} onChange={(e) => setSingleLine(e.target.checked)} /> Collapse to a single line</label>
      </div>

      <div className="rounded-xl border bg-muted/30 p-1">
        <textarea value={output} readOnly rows={9} placeholder="Cleaned text…" className="w-full resize-y rounded-lg bg-transparent p-3 text-sm leading-6 focus-visible:outline-none" />
      </div>

      <div className="flex flex-wrap gap-3">
        <CopyButton value={output} label="Copy result" />
        <button onClick={() => setText("")} className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted">Clear</button>
      </div>
    </div>
  );
}
