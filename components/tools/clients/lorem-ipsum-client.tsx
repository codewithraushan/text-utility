"use client";

import { useState } from "react";
import { RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/tools/copy-button";

const WORDS = (
  "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor " +
  "incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud " +
  "exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure " +
  "in reprehenderit voluptate velit esse cillum eu fugiat nulla pariatur excepteur sint " +
  "occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum"
).split(" ");

const CLASSIC = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, ";
type Unit = "paragraphs" | "sentences" | "words";

function rand(max: number) {
  return Math.floor(Math.random() * max);
}

function word() {
  return WORDS[rand(WORDS.length)];
}

function sentence() {
  const len = 6 + rand(10);
  const words = Array.from({ length: len }, word);
  let s = words.join(" ");
  // sprinkle a comma
  if (len > 8) {
    const at = 3 + rand(len - 5);
    words[at] = words[at] + ",";
    s = words.join(" ");
  }
  return s.charAt(0).toUpperCase() + s.slice(1) + ".";
}

function paragraph() {
  const count = 3 + rand(4);
  return Array.from({ length: count }, sentence).join(" ");
}

export function LoremIpsumClient() {
  const [count, setCount] = useState(3);
  const [unit, setUnit] = useState<Unit>("paragraphs");
  const [startClassic, setStartClassic] = useState(true);
  const [output, setOutput] = useState("");

  function generate() {
    const n = Math.max(1, Math.min(100, Math.floor(count) || 1));
    let result = "";
    if (unit === "paragraphs") {
      const paras = Array.from({ length: n }, paragraph);
      if (startClassic) paras[0] = CLASSIC + paras[0].charAt(0).toLowerCase() + paras[0].slice(1);
      result = paras.join("\n\n");
    } else if (unit === "sentences") {
      const arr = Array.from({ length: n }, sentence);
      if (startClassic) arr[0] = CLASSIC + arr[0].charAt(0).toLowerCase() + arr[0].slice(1);
      result = arr.join(" ");
    } else {
      const arr = Array.from({ length: n }, word);
      result = arr.join(" ");
      result = result.charAt(0).toUpperCase() + result.slice(1) + ".";
      if (startClassic) result = CLASSIC + result.charAt(0).toLowerCase() + result.slice(1);
    }
    setOutput(result);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-4">
        <label className="block text-sm">
          <span className="mb-1 block font-medium">How many</span>
          <input
            type="number"
            min={1}
            max={100}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="w-24 rounded-lg border bg-background px-3 py-2 text-sm"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Unit</span>
          <select value={unit} onChange={(e) => setUnit(e.target.value as Unit)} className="rounded-lg border bg-background px-3 py-2 text-sm">
            <option value="paragraphs">Paragraphs</option>
            <option value="sentences">Sentences</option>
            <option value="words">Words</option>
          </select>
        </label>
        <label className="flex items-center gap-2 pb-2 text-sm">
          <input type="checkbox" checked={startClassic} onChange={(e) => setStartClassic(e.target.checked)} />
          Start with “Lorem ipsum…”
        </label>
        <Button onClick={generate} className="mb-0.5">
          <RefreshCw className="h-4 w-4" />
          Generate
        </Button>
      </div>

      <div className="rounded-xl border bg-muted/30 p-1">
        <textarea value={output} readOnly rows={11} placeholder="Your placeholder text will appear here…" className="w-full resize-y rounded-lg bg-transparent p-3 text-sm leading-6 focus-visible:outline-none" />
      </div>

      <div className="flex flex-wrap gap-3">
        <CopyButton value={output} label="Copy text" />
      </div>
    </div>
  );
}
