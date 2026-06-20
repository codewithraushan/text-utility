import type { Metadata } from "next";

import { getTool } from "@/data/tools";
import { toolMetadata } from "@/lib/tool-metadata";
import { ToolPage, type FaqItem } from "@/components/tools/tool-page";
import { LoremIpsumClient } from "@/components/tools/clients/lorem-ipsum-client";

const SLUG = "lorem-ipsum-generator";
export const metadata: Metadata = toolMetadata(SLUG);

const faqs: FaqItem[] = [
  { q: "What is lorem ipsum?", a: "Lorem ipsum is scrambled Latin-like placeholder text used by designers and developers to fill layouts before the real content is ready, so the focus stays on visual design." },
  { q: "How do I generate placeholder text?", a: "Choose how many paragraphs, sentences or words you want, optionally start with the classic 'Lorem ipsum dolor sit amet', then click Generate and copy the result." },
  { q: "Can I generate just a few words or sentences?", a: "Yes. Switch the unit to Sentences or Words and set the count to get exactly the amount you need." },
  { q: "Is anything uploaded?", a: "No. The text is generated entirely in your browser." },
];

export default function Page() {
  const tool = getTool(SLUG)!;
  return (
    <ToolPage
      tool={tool}
      faqs={faqs}
      article={
        <>
          <h2>Generate lorem ipsum placeholder text</h2>
          <p>
            Quickly create dummy text for mockups, templates and design
            comps. Pick paragraphs, sentences or words, decide how many, and copy
            the generated lorem ipsum straight into your project.
          </p>
          <h3>Why designers use placeholder text</h3>
          <ul>
            <li>Fill layouts before the real copy is ready.</li>
            <li>Keep attention on design, spacing and typography.</li>
            <li>Show clients realistic-looking content blocks.</li>
          </ul>
        </>
      }
    >
      <LoremIpsumClient />
    </ToolPage>
  );
}
