import {
  ArrowDownAZ,
  Calculator,
  CaseSensitive,
  Eraser,
  GitCompare,
  ListChecks,
  Pilcrow,
  Replace,
  Type,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Calculator,
  CaseSensitive,
  ListChecks,
  ArrowDownAZ,
  Replace,
  GitCompare,
  Eraser,
  Pilcrow,
};

export function ToolIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICONS[name] ?? Type;
  return <Icon className={className} />;
}
