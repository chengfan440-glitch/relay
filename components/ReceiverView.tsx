"use client";

import { useMemo, useState } from "react";
import type { HandoffBoard } from "@/lib/schema";
import { CertaintyBadge, SourceLine } from "./CertaintyBadge";
import { Button } from "./ui/button";

type ItemStatus = "open" | "acknowledged" | "needs_clarification";

type Props = {
  board: HandoffBoard;
  rawText: string;
};

/**
 * 接手视图：接手人逐项确认或标记需要澄清，顶部显示未确认计数。
 * 状态只存在本页（原型级），不做账号与实时协作。
 */
export function ReceiverView({ board, rawText }: Props) {
  const items = useMemo(
    () => [
      ...board.mustKnow.map((m) => ({ id: m.id, kind: "必须知道" as const, text: m.text, certainty: m.certainty, source: m.source })),
      ...board.actions.map((a) => ({ id: a.id, kind: "下一步行动" as const, text: a.text, certainty: a.certainty, source: a.source })),
      ...board.openQuestions.map((q) => ({ id: q.id, kind: "未决问题" as const, text: q.text, certainty: q.certainty, source: q.source })),
    ],
    [board],
  );
  const [statuses, setStatuses] = useState<Record<string, ItemStatus>>({});
  const unconfirmed = items.filter((it) => statuses[it.id] !== "acknowledged").length;
  const confirmed = items.length - unconfirmed;

  const setStatus = (id: string, s: ItemStatus) => setStatuses((prev) => ({ ...prev, [id]: s }));

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-4 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div>
          <p className="text-2xl font-bold">
            {confirmed} / {items.length} 已确认
          </p>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {unconfirmed === 0 ? "全部事项已确认，可以开始执行。" : `还有 ${unconfirmed} 项未确认。`}
          </p>
        </div>
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all"
            style={{ width: items.length ? `${(confirmed / items.length) * 100}%` : "0%" }}
          />
        </div>
      </div>

      <div className="space-y-3">
        {items.map((it) => {
          const st = statuses[it.id] ?? "open";
          return (
            <article
              key={it.id}
              className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="mr-2 inline-flex items-center rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                    {it.kind}
                  </span>
                  <CertaintyBadge certainty={it.certainty} />
                </div>
                {st === "acknowledged" && (
                  <span className="inline-flex items-center rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200">
                    已确认
                  </span>
                )}
                {st === "needs_clarification" && (
                  <span className="inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-900/40 dark:text-amber-200">
                    需要澄清
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm font-medium leading-6 text-zinc-900 dark:text-zinc-100">{it.text}</p>
              <p className="mt-2 rounded-lg bg-zinc-50 p-2.5 text-xs leading-5 text-zinc-600 dark:bg-zinc-800/60 dark:text-zinc-300">
                <SourceLine startLine={it.source.startLine} endLine={it.source.endLine} />
                <span className="mt-1 block">“{it.source.quote}”</span>
              </p>
              <div className="mt-3 flex gap-2">
                <Button size="sm" variant={st === "acknowledged" ? "default" : "outline"} onClick={() => setStatus(it.id, "acknowledged")}>
                  已确认
                </Button>
                <Button
                  size="sm"
                  variant={st === "needs_clarification" ? "default" : "outline"}
                  onClick={() => setStatus(it.id, "needs_clarification")}
                >
                  需要澄清
                </Button>
              </div>
            </article>
          );
        })}
      </div>

      <details className="mt-8 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
        <summary className="cursor-pointer text-sm font-medium">查看交接原文（{rawText.split("\n").filter(Boolean).length} 行）</summary>
        <ol className="mt-3 space-y-1.5">
          {rawText.split("\n").map((line, i) => (
            <li key={i} className="flex gap-3 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
              <span className="w-6 shrink-0 text-right font-mono text-xs leading-6 text-zinc-400">{i + 1}</span>
              <span>{line}</span>
            </li>
          ))}
        </ol>
      </details>
    </div>
  );
}
