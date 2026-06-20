/**
 * Tool registry - the single source of truth for every text tool on the site.
 *
 * Drives the home grid, the /tools listing, the sitemap, internal cross-links
 * and the per-tool SEO metadata. Add a tool here and create its page route at
 * `app/<slug>/page.tsx`.
 */
export type Tool = {
  /** URL slug; route lives at app/<slug>/page.tsx. Also the canonical path. */
  slug: string;
  /** Short display name used in nav/cards. */
  name: string;
  /** SEO <title> (without the brand suffix, which the layout template adds). */
  title: string;
  /** Meta description + card subtitle. */
  description: string;
  /** Long-tail keywords this page targets. */
  keywords: string[];
  /** Lucide icon name (resolved in the UI). */
  icon: string;
  /** Sort/launch priority - higher shows first. */
  priority: number;
  /** ISO date the tool was added (drives sitemap lastmod). */
  addedAt: string;
  /** Whether to feature on the home hero row. */
  featured?: boolean;
};

export const tools: Tool[] = [
  {
    slug: "word-counter",
    name: "Word Counter",
    title: "Word Counter - Count Words & Characters Online",
    description:
      "Count words, characters, sentences, paragraphs and reading time as you type. Free, instant and private - your text is processed in your browser and never uploaded.",
    keywords: [
      "word counter",
      "character counter",
      "count words online",
      "word count tool",
      "letter count",
    ],
    icon: "Calculator",
    priority: 100,
    addedAt: "2026-06-20",
    featured: true,
  },
  {
    slug: "case-converter",
    name: "Case Converter",
    title: "Case Converter - UPPERCASE, lowercase, Title Case",
    description:
      "Convert text to UPPERCASE, lowercase, Title Case, Sentence case, capitalized, aLtErNaTiNg and inVERSE case instantly. Runs in your browser - no upload.",
    keywords: [
      "case converter",
      "uppercase to lowercase",
      "title case converter",
      "sentence case",
      "change text case",
    ],
    icon: "CaseSensitive",
    priority: 90,
    addedAt: "2026-06-20",
    featured: true,
  },
  {
    slug: "remove-duplicate-lines",
    name: "Remove Duplicate Lines",
    title: "Remove Duplicate Lines from Text Online",
    description:
      "Remove duplicate or repeated lines from a list, optionally ignoring case and trimming spaces. Fast and private - everything happens in your browser.",
    keywords: [
      "remove duplicate lines",
      "delete duplicate lines",
      "dedupe list",
      "unique lines",
      "remove repeated lines",
    ],
    icon: "ListChecks",
    priority: 85,
    addedAt: "2026-06-20",
    featured: true,
  },
  {
    slug: "sort-text",
    name: "Sort Text Lines",
    title: "Sort Text Lines Alphabetically or Numerically Online",
    description:
      "Sort lines alphabetically (A-Z or Z-A), numerically, by length, reverse or shuffle them, and remove blank lines. Free, instant and private.",
    keywords: [
      "sort text",
      "sort lines alphabetically",
      "alphabetical order tool",
      "sort list online",
      "reverse line order",
    ],
    icon: "ArrowDownAZ",
    priority: 80,
    addedAt: "2026-06-20",
    featured: true,
  },
  {
    slug: "find-and-replace",
    name: "Find and Replace",
    title: "Find and Replace Text Online (with Regex)",
    description:
      "Find and replace text with options for case sensitivity, whole word and regular expressions. Replace all occurrences instantly - private, no upload.",
    keywords: [
      "find and replace",
      "replace text online",
      "regex replace",
      "search and replace tool",
      "bulk replace text",
    ],
    icon: "Replace",
    priority: 70,
    addedAt: "2026-06-20",
  },
  {
    slug: "text-compare",
    name: "Text Compare",
    title: "Compare Two Texts Online - Find the Difference",
    description:
      "Compare two blocks of text line by line and see exactly what was added, removed or changed. A free, private online text diff checker - no upload.",
    keywords: [
      "text compare",
      "compare two texts",
      "text diff online",
      "difference checker",
      "diff tool",
    ],
    icon: "GitCompare",
    priority: 60,
    addedAt: "2026-06-20",
  },
  {
    slug: "remove-extra-spaces",
    name: "Remove Extra Spaces",
    title: "Remove Extra Spaces & Blank Lines from Text Online",
    description:
      "Clean up text by removing extra spaces, tabs, leading/trailing whitespace and blank lines. Free, instant and fully private in your browser.",
    keywords: [
      "remove extra spaces",
      "remove double spaces",
      "trim whitespace",
      "remove blank lines",
      "clean up text",
    ],
    icon: "Eraser",
    priority: 50,
    addedAt: "2026-06-20",
  },
  {
    slug: "lorem-ipsum-generator",
    name: "Lorem Ipsum Generator",
    title: "Lorem Ipsum Generator - Free Placeholder Text",
    description:
      "Generate lorem ipsum placeholder text by paragraphs, sentences or words, with an option to start with the classic 'Lorem ipsum dolor sit amet'. Copy instantly.",
    keywords: [
      "lorem ipsum generator",
      "placeholder text",
      "dummy text generator",
      "lorem ipsum",
      "filler text",
    ],
    icon: "Pilcrow",
    priority: 40,
    addedAt: "2026-06-20",
  },
];

export function getTool(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}

export const toolsByPriority = [...tools].sort((a, b) => b.priority - a.priority);
