import type { Metadata } from "next";

import { getTool } from "@/data/tools";
import { toolMetadata } from "@/lib/tool-metadata";
import { ToolPage, type FaqItem } from "@/components/tools/tool-page";
import { RemoveDuplicateLinesClient } from "@/components/tools/clients/remove-duplicate-lines-client";

const SLUG = "remove-duplicate-lines";
export const metadata: Metadata = toolMetadata(SLUG);

const faqs: FaqItem[] = [
  { q: "How do I remove duplicate lines?", a: "Paste your list with one item per line. Duplicates are removed automatically, keeping the first occurrence. Toggle options to ignore case, trim spaces, drop blank lines or sort the result." },
  { q: "Does it keep the original order?", a: "Yes, by default the first occurrence of each line is kept in its original position. Enable 'Sort A–Z' if you'd prefer an alphabetical result." },
  { q: "Can it ignore case and spaces?", a: "Yes. 'Ignore case' treats Apple and apple as the same, and 'Trim spaces' ignores leading/trailing whitespace when comparing." },
  { q: "Is my list uploaded?", a: "No. De-duplication runs entirely in your browser." },
];

export default function Page() {
  const tool = getTool(SLUG)!;
  return (
    <ToolPage
      tool={tool}
      faqs={faqs}
      article={
        <>
          <h2>Remove duplicate lines from any list</h2>
          <p>
            Clean up email lists, keyword lists, CSV columns or any line-separated
            text by stripping out repeated entries. The tool keeps the first
            occurrence of each line and can optionally ignore case, trim spaces,
            remove blank lines and sort the result.
          </p>
          <h3>Common uses</h3>
          <ul>
            <li>De-duplicate email or keyword lists.</li>
            <li>Clean up exported data before importing it elsewhere.</li>
            <li>Get a unique set of values from a messy paste.</li>
          </ul>
        </>
      }
    >
      <RemoveDuplicateLinesClient />
    </ToolPage>
  );
}
