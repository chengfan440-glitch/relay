"use client";

import { Button } from "./ui/button";

type Props = {
  open: boolean;
  rawText: string;
  startLine: number;
  endLine: number;
  onClose: () => void;
};

/** 来源抽屉：展示交接原文全文，高亮卡片对应的行。 */
export function SourceDrawer({ open, rawText, startLine, endLine, onClose }: Props) {
  if (!open) return null;
  const lines = rawText.split("\n");
  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="原文来源">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <aside className="relative flex h-full w-full max-w-md flex-col bg-white shadow-xl dark:bg-zinc-900">
        <div className="flex items-center justify-between border-b border-zinc-200 p-4 dark:border-zinc-800">
          <h2 className="text-base font-semibold">
            原文来源：第 {startLine}
            {endLine !== startLine ? `–${endLine}` : ""} 行
          </h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            关闭
          </Button>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <ol className="space-y-2">
            {lines.map((line, i) => {
              const n = i + 1;
              const active = n >= startLine && n <= endLine;
              return (
                <li
                  key={n}
                  className={`flex gap-3 rounded-lg px-3 py-2 text-sm leading-6 ${
                    active
                      ? "bg-amber-100 font-medium text-zinc-900 dark:bg-amber-900/50 dark:text-amber-100"
                      : "text-zinc-600 dark:text-zinc-400"
                  }`}
                >
                  <span className="w-6 shrink-0 text-right font-mono text-xs leading-6 text-zinc-400">{n}</span>
                  <span>{line || "（空行）"}</span>
                </li>
              );
            })}
          </ol>
        </div>
        <p className="border-t border-zinc-200 p-4 text-xs leading-5 text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
          高亮行就是这张卡片的证据。Relay 只展示原文写了的内容，不补写、不改写。
        </p>
      </aside>
    </div>
  );
}
