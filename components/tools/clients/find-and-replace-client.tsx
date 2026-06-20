"use client";

import { useMemo, useState } from "react";

import { CopyButton } from "@/components/tools/copy-button";

// Cap the input that regex runs over: a user-supplied pattern could backtrack
// pathologically (ReDoS), and although it only affects the user's own tab, we
// keep it responsive by bounding the work.
const REGEX_MAX_INPUT = 50_000;

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function FindAndReplaceClient() {
  const [text, setText] = useState("");
  const [find, setFind] = useState("");
  const [replace, setReplace] = useState("");
  const [matchCase, setMatchCase] = useState(false);
  const [wholeWord, setWholeWord] = useState(false);
  const [useRegex, setUseRegex] = useState(false);

  const { output, count, error } = useMemo(() => {
    if (!find) return { output: text, count: 0, error: "" };
    if (useRegex && text.length > REGEX_MAX_INPUT) {
      return { output: text, count: 0, error: `Regex mode is limited to ${REGEX_MAX_INPUT.toLocaleString()} characters.` };
    }
    try {
      let pattern = useRegex ? find : escapeRegExp(find);
      if (wholeWord) pattern = `\\b(?:${pattern})\\b`;
      const flags = matchCase ? "g" : "gi";
      const re = new RegExp(pattern, flags);
      let n = 0;
      const out = text.replace(re, () => {
        n++;
        return replace;
      });
      return { output: out, count: n, error: "" };
    } catch {
      return { output: text, count: 0, error: "Invalid regular expression." };
    }
  }, [text, find, replace, matchCase, wholeWord, useRegex]);

  return (
    <div className="space-y-4">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste your text here…"
        rows={8}
        className="w-full resize-y rounded-xl border bg-background p-4 text-sm leading-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Find</span>
          <input value={find} onChange={(e) => setFind(e.target.value)} placeholder={useRegex ? "pattern, e.g. \\d+" : "text to find"} className="w-full rounded-lg border bg-background px-3 py-2 font-mono text-sm" />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Replace with</span>
          <input value={replace} onChange={(e) => setReplace(e.target.value)} placeholder="replacement" className="w-full rounded-lg border bg-background px-3 py-2 font-mono text-sm" />
        </label>
      </div>

      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
        <label className="flex items-center gap-2"><input type="checkbox" checked={matchCase} onChange={(e) => setMatchCase(e.target.checked)} /> Match case</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={wholeWord} onChange={(e) => setWholeWord(e.target.checked)} /> Whole word</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={useRegex} onChange={(e) => setUseRegex(e.target.checked)} /> Regular expression</label>
      </div>

      <div className="rounded-xl border bg-muted/30 p-1">
        <textarea value={output} readOnly rows={8} placeholder="Result will appear here…" className="w-full resize-y rounded-lg bg-transparent p-3 text-sm leading-6 focus-visible:outline-none" />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <CopyButton value={output} label="Copy result" />
        <button onClick={() => setText("")} className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted">Clear</button>
        {error ? (
          <span className="text-sm text-destructive">{error}</span>
        ) : (
          find && <span className="text-sm text-muted-foreground">{count} {count === 1 ? "replacement" : "replacements"}</span>
        )}
      </div>
    </div>
  );
}
