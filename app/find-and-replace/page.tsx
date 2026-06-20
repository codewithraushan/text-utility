import type { Metadata } from "next";

import { getTool } from "@/data/tools";
import { toolMetadata } from "@/lib/tool-metadata";
import { ToolPage, type FaqItem } from "@/components/tools/tool-page";
import { FindAndReplaceClient } from "@/components/tools/clients/find-and-replace-client";

const SLUG = "find-and-replace";
export const metadata: Metadata = toolMetadata(SLUG);

const faqs: FaqItem[] = [
  { q: "How do I find and replace text?", a: "Paste your text, type what to find and what to replace it with. Every match is replaced instantly and the count is shown. Use the options for case sensitivity, whole words or regular expressions." },
  { q: "Does it support regular expressions?", a: "Yes. Tick 'Regular expression' to use regex patterns like \\d+ or (cat|dog). You can reference capture groups in the replacement using $1, $2, and so on." },
  { q: "Does 'whole word' avoid partial matches?", a: "Yes. With 'Whole word' on, searching for 'cat' won't match 'category' — only the standalone word." },
  { q: "Is my text uploaded?", a: "No. Find and replace runs entirely in your browser." },
];

export default function Page() {
  const tool = getTool(SLUG)!;
  return (
    <ToolPage
      tool={tool}
      faqs={faqs}
      article={
        <>
          <h2>Find and replace text online</h2>
          <p>
            Replace every occurrence of a word or phrase in one go, with optional
            case matching, whole-word matching and full regular-expression
            support. Great for cleaning up data, swapping placeholders, or
            reformatting text in bulk.
          </p>
          <h3>Features</h3>
          <ul>
            <li>Match case and whole words.</li>
            <li>Regular expressions with capture groups ($1, $2).</li>
            <li>Live replacement count.</li>
          </ul>
        </>
      }
    >
      <FindAndReplaceClient />
    </ToolPage>
  );
}
