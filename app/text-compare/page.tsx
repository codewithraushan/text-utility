import type { Metadata } from "next";

import { getTool } from "@/data/tools";
import { toolMetadata } from "@/lib/tool-metadata";
import { ToolPage, type FaqItem } from "@/components/tools/tool-page";
import { TextCompareClient } from "@/components/tools/clients/text-compare-client";

const SLUG = "text-compare";
export const metadata: Metadata = toolMetadata(SLUG);

const faqs: FaqItem[] = [
  { q: "How do I compare two texts?", a: "Paste the original text on the left and the changed text on the right. The tool shows a line-by-line diff: added lines are green, removed lines are red, and unchanged lines are plain." },
  { q: "Does it compare word by word or line by line?", a: "It compares line by line using a longest-common-subsequence diff, which clearly shows which whole lines were added or removed between the two versions." },
  { q: "Is there a size limit?", a: "Each side is limited to a few thousand lines so the comparison stays fast and responsive in your browser." },
  { q: "Is my text uploaded?", a: "No. The comparison runs entirely in your browser." },
];

export default function Page() {
  const tool = getTool(SLUG)!;
  return (
    <ToolPage
      tool={tool}
      faqs={faqs}
      article={
        <>
          <h2>Compare two texts and spot the differences</h2>
          <p>
            Paste two versions of a document, list or code snippet to see exactly
            what changed between them. The diff highlights added and removed lines
            so you can review edits at a glance — useful for proofreading drafts,
            checking config changes or reviewing copy.
          </p>
          <h3>How to read the result</h3>
          <ul>
            <li><span className="text-green-600 dark:text-green-400">Green</span> lines were added in the changed text.</li>
            <li><span className="text-red-600 dark:text-red-400">Red</span> lines were removed from the original.</li>
            <li>Plain lines are unchanged.</li>
          </ul>
        </>
      }
    >
      <TextCompareClient />
    </ToolPage>
  );
}
