"use client";

import { useMemo, useState } from "react";

type Row = { type: "same" | "add" | "remove"; text: string };

// Bound the diff so a huge paste can't make the O(n×m) LCS table explode.
const MAX_LINES = 2500;

function diffLines(a: string[], b: string[]): Row[] {
  const n = a.length;
  const m = b.length;
  // LCS length table.
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const rows: Row[] = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      rows.push({ type: "same", text: a[i] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      rows.push({ type: "remove", text: a[i] });
      i++;
    } else {
      rows.push({ type: "add", text: b[j] });
      j++;
    }
  }
  while (i < n) rows.push({ type: "remove", text: a[i++] });
  while (j < m) rows.push({ type: "add", text: b[j++] });
  return rows;
}

export function TextCompareClient() {
  const [left, setLeft] = useState("");
  const [right, setRight] = useState("");

  const { rows, error, added, removed } = useMemo(() => {
    if (!left && !right) return { rows: [] as Row[], error: "", added: 0, removed: 0 };
    const a = left.split("\n");
    const b = right.split("\n");
    if (a.length > MAX_LINES || b.length > MAX_LINES) {
      return { rows: [] as Row[], error: `Each side is limited to ${MAX_LINES.toLocaleString()} lines.`, added: 0, removed: 0 };
    }
    const rows = diffLines(a, b);
    return {
      rows,
      error: "",
      added: rows.filter((r) => r.type === "add").length,
      removed: rows.filter((r) => r.type === "remove").length,
    };
  }, [left, right]);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Original text</span>
          <textarea value={left} onChange={(e) => setLeft(e.target.value)} rows={9} placeholder="Paste the first text…" className="w-full resize-y rounded-xl border bg-background p-3 text-sm leading-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Changed text</span>
          <textarea value={right} onChange={(e) => setRight(e.target.value)} rows={9} placeholder="Paste the second text…" className="w-full resize-y rounded-xl border bg-background p-3 text-sm leading-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        </label>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      {rows.length > 0 && (
        <>
          <div className="flex flex-wrap gap-4 text-sm">
            <span className="text-green-600 dark:text-green-400">+ {added} added</span>
            <span className="text-red-600 dark:text-red-400">− {removed} removed</span>
            <span className="text-muted-foreground">{added === 0 && removed === 0 ? "Texts are identical" : ""}</span>
          </div>
          <div className="overflow-x-auto rounded-xl border bg-background">
            <pre className="min-w-full text-sm leading-6">
              {rows.map((r, i) => (
                <div
                  key={i}
                  className={
                    r.type === "add"
                      ? "bg-green-500/10 text-green-700 dark:text-green-300"
                      : r.type === "remove"
                        ? "bg-red-500/10 text-red-700 dark:text-red-300"
                        : ""
                  }
                >
                  <span className="select-none px-2 text-muted-foreground">{r.type === "add" ? "+" : r.type === "remove" ? "−" : " "}</span>
                  <span className="whitespace-pre-wrap break-words">{r.text || " "}</span>
                </div>
              ))}
            </pre>
          </div>
        </>
      )}
    </div>
  );
}
