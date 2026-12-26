"use client";

import { useState } from "react";
import type { HandoffBoard } from "@/lib/schema";
import { MustKnowCard, ActionCard, OpenQuestionCard } from "./ActionCard";
import { SourceDrawer } from "./SourceDrawer";

type Props = {
  board: HandoffBoard;
  rawText: string;
};

export function HandoffBoard({ board, rawText }: Props) {
  const [drawer, setDrawer] = useState<{ startLine: number; endLine: number } | null>(null);
  const showSource = (startLine: number, endLine: number) => setDrawer({ startLine, endLine });

  return (
    <div>
      <div className="grid gap-6 lg:grid-cols-3">
        <section aria-label="必须知道">
          <h2 className="mb-3 flex items-center gap-2 text-base font-semibold">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />
            必须知道
            <span className="text-sm font-normal text-zinc-500">（{board.mustKnow.length}）</span>
          </h2>
          <div className="space-y-3">
            {board.mustKnow.map((item) => (
              <MustKnowCard key={item.id} item={item} onShowSource={showSource} />
            ))}
            {board.mustKnow.length === 0 && <p className="text-sm text-zinc-500">暂无已确认事实。</p>}
          </div>
        </section>

        <section aria-label="下一步行动">
          <h2 className="mb-3 flex items-center gap-2 text-base font-semibold">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-sky-500" />
            下一步行动
            <span className="text-sm font-normal text-zinc-500">（{board.actions.length}）</span>
          </h2>
          <div className="space-y-3">
            {board.actions.map((item) => (
              <ActionCard key={item.id} item={item} onShowSource={showSource} />
            ))}
            {board.actions.length === 0 && <p className="text-sm text-zinc-500">暂无行动任务。</p>}
          </div>
        </section>

        <section aria-label="未决问题">
          <h2 className="mb-3 flex items-center gap-2 text-base font-semibold">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-amber-500" />
            未决问题
            <span className="text-sm font-normal text-zinc-500">（{board.openQuestions.length}）</span>
          </h2>
          <div className="space-y-3">
            {board.openQuestions.map((item) => (
              <OpenQuestionCard key={item.id} item={item} onShowSource={showSource} />
            ))}
            {board.openQuestions.length === 0 && <p className="text-sm text-zinc-500">暂无未决问题。</p>}
          </div>
        </section>
      </div>

      <SourceDrawer
        open={drawer !== null}
        rawText={rawText}
        startLine={drawer?.startLine ?? 1}
        endLine={drawer?.endLine ?? 1}
        onClose={() => setDrawer(null)}
      />
    </div>
  );
}
