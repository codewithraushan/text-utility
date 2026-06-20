import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${siteConfig.name} for feedback, tool requests or support.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="container content max-w-3xl py-10">
      <h1 className="text-3xl font-extrabold tracking-tight">Contact Us</h1>
      <p>
        We&rsquo;d love to hear from you. Whether you have feedback, found a bug,
        or want to suggest a new text tool, get in touch.
      </p>
      <h2>Email</h2>
      <p>
        <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
      </p>
      <p>
        We read every message and typically respond within a couple of business
        days. Because all our tools run in your browser and we never receive your
        content, please just describe the issue and we&rsquo;ll help.
      </p>
    </div>
  );
}
