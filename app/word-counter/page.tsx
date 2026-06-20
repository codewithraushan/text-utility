import type { Metadata } from "next";

import { getTool } from "@/data/tools";
import { toolMetadata } from "@/lib/tool-metadata";
import { ToolPage, type FaqItem } from "@/components/tools/tool-page";
import { WordCounterClient } from "@/components/tools/clients/word-counter-client";

const SLUG = "word-counter";
export const metadata: Metadata = toolMetadata(SLUG);

const faqs: FaqItem[] = [
  { q: "How does the word counter work?", a: "Just type or paste your text. The word, character, sentence, paragraph and line counts update live as you type, along with estimated reading and speaking time." },
  { q: "Does it count characters with and without spaces?", a: "Yes. You get both the total character count and the count excluding spaces, which is useful for fields that limit characters." },
  { q: "How is reading time calculated?", a: "Reading time assumes about 200 words per minute and speaking time about 130 words per minute — typical averages for adults." },
  { q: "Is my text uploaded anywhere?", a: "No. Everything is counted in your browser; your text never leaves your device." },
];

export default function Page() {
  const tool = getTool(SLUG)!;
  return (
    <ToolPage
      tool={tool}
      faqs={faqs}
      article={
        <>
          <h2>Count words and characters instantly</h2>
          <p>
            This free word counter shows your word and character count in real
            time as you type or paste, making it easy to stay within limits for
            essays, applications, social posts, meta descriptions and more. It
            also reports sentences, paragraphs, lines and estimated reading time.
          </p>
          <h3>Why use this tool</h3>
          <ul>
            <li>Live counts — no button to press.</li>
            <li>Characters with and without spaces.</li>
            <li>100% private — nothing is uploaded.</li>
          </ul>
        </>
      }
    >
      <WordCounterClient />
    </ToolPage>
  );
}
