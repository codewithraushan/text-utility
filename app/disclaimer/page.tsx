import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: `Disclaimer for ${siteConfig.name}.`,
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <div className="container content max-w-3xl py-10">
      <h1 className="text-3xl font-extrabold tracking-tight">Disclaimer</h1>
      <p>Last updated: 20 June 2026</p>

      <p>
        The information and tools provided by {siteConfig.name} are for general
        utility purposes only. All text processing is performed in your browser,
        and we do not receive or store your content.
      </p>

      <h2>Accuracy of results</h2>
      <p>
        We make every effort to ensure our tools produce correct output, such as
        accurate counts or the requested sort order. However, exact results can
        depend on your input and browser. You are responsible for checking that
        any output meets the specific requirements of the place where you intend
        to use it.
      </p>

      <h2>External links and advertising</h2>
      <p>
        This site may contain advertisements and links to third-party websites. We
        are not responsible for the content, policies or practices of those third
        parties.
      </p>

      <h2>No professional advice</h2>
      <p>
        This site does not provide legal or professional advice. Always confirm
        any requirements with the relevant authority before submission.
      </p>
    </div>
  );
}
