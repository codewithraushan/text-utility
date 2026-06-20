import type { Metadata } from "next";

import { getTool } from "@/data/tools";
import { toolMetadata } from "@/lib/tool-metadata";
import { ToolPage, type FaqItem } from "@/components/tools/tool-page";
import { CaseConverterClient } from "@/components/tools/clients/case-converter-client";

const SLUG = "case-converter";
export const metadata: Metadata = toolMetadata(SLUG);

const faqs: FaqItem[] = [
  { q: "What cases can I convert to?", a: "UPPERCASE, lowercase, Title Case, Sentence case, Capitalized Case, aLtErNaTiNg cAsE and InVeRsE cAsE. Click a button to transform your text in place." },
  { q: "What's the difference between Title Case and Capitalized Case?", a: "Capitalized Case capitalises the first letter of every word. Title Case does the same here but starts from a lowercased version, which is handy for fixing ALL-CAPS headings." },
  { q: "Can I convert ALL CAPS back to normal?", a: "Yes — paste your all-caps text and click Sentence case or lowercase to bring it back to readable text." },
  { q: "Is my text uploaded?", a: "No. The conversion happens entirely in your browser." },
];

export default function Page() {
  const tool = getTool(SLUG)!;
  return (
    <ToolPage
      tool={tool}
      faqs={faqs}
      article={
        <>
          <h2>Convert text case online</h2>
          <p>
            Quickly change the capitalisation of any text. Whether you need to fix
            a heading that came in as ALL CAPS, format a title, or clean up a
            sentence, pick a case and the converter rewrites your text instantly.
          </p>
          <h3>Available cases</h3>
          <ul>
            <li>UPPERCASE and lowercase</li>
            <li>Title Case and Sentence case</li>
            <li>Capitalized, aLtErNaTiNg and InVeRsE case</li>
          </ul>
        </>
      }
    >
      <CaseConverterClient />
    </ToolPage>
  );
}
