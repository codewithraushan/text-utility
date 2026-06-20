import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${siteConfig.name} - free, private, browser-based text tools from ${siteConfig.poweredBy}.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="container content max-w-3xl py-10">
      <h1 className="text-3xl font-extrabold tracking-tight">About {siteConfig.name}</h1>
      <p>
        {siteConfig.name} is a free collection of online text tools built by{" "}
        {siteConfig.poweredBy}. Our goal is simple: let anyone count, convert,
        clean up, sort and compare text without installing software, creating an
        account or handing their content to a stranger&rsquo;s server.
      </p>
      <h2>Privacy first</h2>
      <p>
        Every tool on this site runs entirely inside your web browser. Your text
        is processed on your own device and is never uploaded to us or anyone
        else. When you close the tab, nothing remains.
      </p>
      <h2>Free and open to everyone</h2>
      <p>
        There are no sign-ups and no hidden limits. The site is supported by
        unobtrusive advertising, which lets us keep the tools free for students,
        writers, professionals and developers across India and beyond.
      </p>
      <h2>Contact</h2>
      <p>
        Have feedback or a tool request? Email us at{" "}
        <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.
      </p>
    </div>
  );
}
