import Link from "next/link";

import { toolsByPriority } from "@/data/tools";

export default function NotFound() {
  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <p className="text-6xl font-extrabold text-primary">404</p>
      <h1 className="mt-4 text-2xl font-bold">Page not found</h1>
      <p className="mt-2 max-w-md text-muted-foreground">
        The page you&rsquo;re looking for doesn&rsquo;t exist. Try one of our
        text tools instead.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {toolsByPriority.slice(0, 4).map((t) => (
          <Link
            key={t.slug}
            href={`/${t.slug}`}
            className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted"
          >
            {t.name}
          </Link>
        ))}
      </div>
      <Link href="/" className="mt-6 text-sm font-medium text-primary underline underline-offset-4">
        Back to home
      </Link>
    </div>
  );
}
