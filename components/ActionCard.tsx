import type { Action, MustKnow, OpenQuestion } from "@/lib/schema";
import { CertaintyBadge, SourceLine } from "./CertaintyBadge";

type CardProps = {
  onShowSource: (startLine: number, endLine: number) => void;
};

export function MustKnowCard({ item, onShowSource }: { item: MustKnow } & CardProps) {
  return (
    <article className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium leading-6 text-zinc-900 dark:text-zinc-100">{item.text}</p>
        <CertaintyBadge certainty={item.certainty} />
      </div>
      <button
        type="button"
        onClick={() => onShowSource(item.source.startLine, item.source.endLine)}
        className="mt-3 block w-full rounded-lg bg-zinc-50 p-2.5 text-left hover:bg-zinc-100 dark:bg-zinc-800/60 dark:hover:bg-zinc-800"
      >
        <SourceLine startLine={item.source.startLine} endLine={item.source.endLine} />
        <p className="mt-1 text-xs leading-5 text-zinc-600 dark:text-zinc-300">“{item.source.quote}”</p>
      </button>
    </article>
  );
}

export function ActionCard({ item, onShowSource }: { item: Action } & CardProps) {
  return (
    <article className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium leading-6 text-zinc-900 dark:text-zinc-100">{item.text}</p>
        <CertaintyBadge certainty={item.certainty} />
      </div>
      <dl className="mt-3 space-y-1.5 text-sm">
        <div className="flex gap-2">
          <dt className="w-16 shrink-0 text-zinc-500 dark:text-zinc-400">负责人</dt>
          <dd className={item.owner ? "text-zinc-900 dark:text-zinc-100" : "font-medium text-rose-600 dark:text-rose-400"}>
            {item.owner ?? "未指定"}
          </dd>
        </div>
        <div className="flex gap-2">
          <dt className="w-16 shrink-0 text-zinc-500 dark:text-zinc-400">截止时间</dt>
          <dd className={item.due ? "text-zinc-900 dark:text-zinc-100" : "font-medium text-rose-600 dark:text-rose-400"}>
            {item.due ?? "未指定"}
          </dd>
        </div>
        {item.doneWhen && (
          <div className="flex gap-2">
            <dt className="w-16 shrink-0 text-zinc-500 dark:text-zinc-400">完成标准</dt>
            <dd className="text-zinc-900 dark:text-zinc-100">{item.doneWhen}</dd>
          </div>
        )}
      </dl>
      <button
        type="button"
        onClick={() => onShowSource(item.source.startLine, item.source.endLine)}
        className="mt-3 block w-full rounded-lg bg-zinc-50 p-2.5 text-left hover:bg-zinc-100 dark:bg-zinc-800/60 dark:hover:bg-zinc-800"
      >
        <SourceLine startLine={item.source.startLine} endLine={item.source.endLine} />
        <p className="mt-1 text-xs leading-5 text-zinc-600 dark:text-zinc-300">“{item.source.quote}”</p>
      </button>
    </article>
  );
}

export function OpenQuestionCard({ item, onShowSource }: { item: OpenQuestion } & CardProps) {
  return (
    <article className="rounded-xl border border-amber-200 bg-amber-50 p-4 shadow-sm dark:border-amber-800 dark:bg-amber-950/40">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium leading-6 text-zinc-900 dark:text-zinc-100">{item.text}</p>
        <CertaintyBadge certainty={item.certainty} />
      </div>
      <p className="mt-2 text-xs leading-5 text-zinc-600 dark:text-zinc-300">为什么要确认：{item.why}</p>
      <button
        type="button"
        onClick={() => onShowSource(item.source.startLine, item.source.endLine)}
        className="mt-3 block w-full rounded-lg bg-white/70 p-2.5 text-left hover:bg-white dark:bg-zinc-900/60 dark:hover:bg-zinc-900"
      >
        <SourceLine startLine={item.source.startLine} endLine={item.source.endLine} />
        <p className="mt-1 text-xs leading-5 text-zinc-600 dark:text-zinc-300">“{item.source.quote}”</p>
      </button>
    </article>
  );
}
