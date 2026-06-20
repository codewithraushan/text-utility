import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of use for ${siteConfig.name}.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="container content max-w-3xl py-10">
      <h1 className="text-3xl font-extrabold tracking-tight">Terms of Use</h1>
      <p>Last updated: 20 June 2026</p>

      <h2>Acceptance of terms</h2>
      <p>
        By using {siteConfig.name}, you agree to these terms. If you do not agree,
        please do not use the site.
      </p>

      <h2>Use of the tools</h2>
      <p>
        The tools are provided free of charge for lawful personal and commercial
        use. You are responsible for the content you process with our tools and
        for complying with the requirements of any service you submit results to.
      </p>

      <h2>No warranty</h2>
      <p>
        The tools are provided &ldquo;as is&rdquo; without warranties of any kind.
        While we strive for accurate output (for example, correct word counts or
        sort order), we do not guarantee that results will meet every external
        requirement. Always verify the output before using it anywhere important.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, {siteConfig.poweredBy} shall not be
        liable for any loss or damage arising from your use of, or inability to use,
        this site.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms at any time. Continued use of the site after
        changes constitutes acceptance of the revised terms.
      </p>

      <h2>Contact</h2>
      <p>
        Questions? Email{" "}
        <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.
      </p>
    </div>
  );
}
