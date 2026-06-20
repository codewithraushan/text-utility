import type { Metadata } from "next";

import { getTool } from "@/data/tools";
import { toolMetadata } from "@/lib/tool-metadata";
import { ToolPage, type FaqItem } from "@/components/tools/tool-page";
import { RemoveExtraSpacesClient } from "@/components/tools/clients/remove-extra-spaces-client";

const SLUG = "remove-extra-spaces";
export const metadata: Metadata = toolMetadata(SLUG);

const faqs: FaqItem[] = [
  { q: "How do I remove extra spaces?", a: "Paste your text and the tool collapses multiple spaces into one and trims each line. Use the options to also remove blank lines or collapse everything into a single line." },
  { q: "Does it remove tabs and double spaces?", a: "Yes. 'Collapse multiple spaces' turns any run of spaces or tabs within a line into a single space." },
  { q: "Can it join everything into one line?", a: "Yes. 'Collapse to a single line' removes all line breaks and extra whitespace, leaving one clean line of text." },
  { q: "Is my text uploaded?", a: "No. The cleanup runs entirely in your browser." },
];

export default function Page() {
  const tool = getTool(SLUG)!;
  return (
    <ToolPage
      tool={tool}
      faqs={faqs}
      article={
        <>
          <h2>Clean up extra spaces and blank lines</h2>
          <p>
            Text copied from PDFs, emails or web pages often arrives with double
            spaces, stray tabs and empty lines. This tool tidies it up: collapse
            repeated spaces, trim each line, drop blank lines, or flatten
            everything into a single clean line.
          </p>
          <h3>What it fixes</h3>
          <ul>
            <li>Multiple spaces and tabs between words.</li>
            <li>Leading and trailing whitespace on each line.</li>
            <li>Empty lines and unwanted line breaks.</li>
          </ul>
        </>
      }
    >
      <RemoveExtraSpacesClient />
    </ToolPage>
  );
}
