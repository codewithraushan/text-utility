import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${siteConfig.name}. We process text entirely in your browser and never upload your content.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="container content max-w-3xl py-10">
      <h1 className="text-3xl font-extrabold tracking-tight">Privacy Policy</h1>
      <p>Last updated: 20 June 2026</p>

      <h2>Your text never leaves your device</h2>
      <p>
        {siteConfig.name} performs all text processing &mdash; counting, case
        conversion, sorting, de-duplication, find and replace, comparison and
        cleanup &mdash; locally in your web browser. Your content is{" "}
        <strong>never uploaded</strong> to our servers or any third party. We
        never see, store or have access to the text you work with.
      </p>

      <h2>Information we collect</h2>
      <p>
        We do not require an account and do not collect personal information that
        you provide directly. We use privacy-respecting analytics (such as Google
        Analytics and Microsoft Clarity) to understand aggregate, anonymised usage
        &mdash; for example which tools are popular &mdash; so we can improve the
        site. These services may set cookies and collect data such as your
        approximate location, device and browser type.
      </p>

      <h2>Advertising</h2>
      <p>
        This site displays ads served by Google AdSense. Google and its partners
        may use cookies to serve ads based on your prior visits to this and other
        websites. You can opt out of personalised advertising by visiting{" "}
        <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">
          Google Ads Settings
        </a>
        . For more information, see{" "}
        <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">
          how Google uses information from sites that use its services
        </a>
        .
      </p>

      <h2>Cookies</h2>
      <p>
        Cookies are used by our analytics and advertising partners as described
        above. You can control or delete cookies through your browser settings.
        Disabling cookies will not affect your ability to use the text tools.
      </p>

      <h2>Children&rsquo;s privacy</h2>
      <p>
        Our tools are general-purpose utilities and are not directed at children
        under 13. We do not knowingly collect personal information from children.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy from time to time. Any changes will be posted on
        this page with an updated revision date.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy? Email{" "}
        <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.
      </p>
    </div>
  );
}
