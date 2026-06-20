import type { Metadata } from "next";

import { getTool } from "@/data/tools";
import { toolMetadata } from "@/lib/tool-metadata";
import { ToolPage, type FaqItem } from "@/components/tools/tool-page";
import { SortTextClient } from "@/components/tools/clients/sort-text-client";

const SLUG = "sort-text";
export const metadata: Metadata = toolMetadata(SLUG);

const faqs: FaqItem[] = [
  { q: "How do I sort a list alphabetically?", a: "Paste your lines and click A → Z (or Z → A). You can also sort numerically, by line length, reverse the order or shuffle the lines." },
  { q: "Can it sort numbers correctly?", a: "Yes. The Numeric options sort by the numeric value at the start of each line, so 2 comes before 10 (unlike plain alphabetical sorting)." },
  { q: "Can I remove duplicates and blank lines while sorting?", a: "Yes — use the checkboxes to remove blank lines and duplicates, and to make sorting case-insensitive." },
  { q: "Is my text uploaded?", a: "No. Sorting happens entirely in your browser." },
];

export default function Page() {
  const tool = getTool(SLUG)!;
  return (
    <ToolPage
      tool={tool}
      faqs={faqs}
      article={
        <>
          <h2>Sort text lines online</h2>
          <p>
            Put any list in order: alphabetical, reverse alphabetical, numeric, by
            length, reversed or randomly shuffled. Optionally remove blank lines
            and duplicates, and choose whether sorting is case-sensitive.
          </p>
          <h3>Sorting options</h3>
          <ul>
            <li>Alphabetical A→Z and Z→A</li>
            <li>Numeric ascending and descending</li>
            <li>By length, reversed, or shuffled</li>
          </ul>
        </>
      }
    >
      <SortTextClient />
    </ToolPage>
  );
}
