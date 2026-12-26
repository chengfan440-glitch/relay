import type { Certainty } from "@/lib/schema";

export const CERTAINTY_LABEL: Record<Certainty, string> = {
  explicit: "明确",
  uncertain: "不确定",
  missing: "缺失",
};

export const CERTAINTY_STYLE: Record<Certainty, string> = {
  explicit:
    "bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-900/40 dark:text-emerald-200 dark:border-emerald-700",
  uncertain:
    "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-900/40 dark:text-amber-200 dark:border-amber-700",
  missing:
    "bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-900/40 dark:text-rose-200 dark:border-rose-700",
};

export function CertaintyBadge({ certainty }: { certainty: Certainty }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${CERTAINTY_STYLE[certainty]}`}
    >
      {CERTAINTY_LABEL[certainty]}
    </span>
  );
}

export function SourceLine({ startLine, endLine }: { startLine: number; endLine: number }) {
  return (
    <span className="text-xs text-zinc-500 dark:text-zinc-400">
      来源：第 {startLine}
      {endLine !== startLine ? `–${endLine}` : ""} 行
    </span>
  );
}
