"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { DEMO_A_TEXT, DEMO_B_TEXT, parseHandoff } from "@/lib/parser";
import { saveBoard } from "@/lib/shareState";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function HomePage() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [parseSource, setParseSource] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleGenerate = async () => {
    if (!text.trim()) {
      setError("请先粘贴交接原文，或加载演示样例。");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const { board, source } = await parseHandoff(text);
      setParseSource(source);
      saveBoard(board, text);
      router.push("/workspace");
    } catch {
      setError("生成失败，请重试。");
    } finally {
      setLoading(false);
    }
  };

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".txt")) {
      setError("只支持 .txt 文本文件。");
      return;
    }
    const content = await file.text();
    setText(content);
    setError(null);
  };

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">把混乱的交接，变成能接手的任务板</h1>
      <p className="mt-3 text-base leading-7 text-zinc-600 dark:text-zinc-300">
        粘贴一段轮班交接原文，Relay 会把它拆成三栏：<strong>必须知道</strong>、
        <strong>下一步行动</strong>、<strong>未决问题</strong>。每张卡都带原文摘录和来源行号；
        原文没写负责人或时间，就显示“未指定”，绝不编造。
      </p>

      <div className="mt-8 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <label htmlFor="handoff-text" className="mb-2 block text-sm font-medium">
          交接原文
        </label>
        <Textarea
          id="handoff-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={"例如：\n主舞台 19:30 前要完成音响测试。\n供应商说下午 5 点回电，但还没回。\n小李可能去取钥匙。……"}
          className="min-h-[220px] leading-6"
        />
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Button variant="secondary" size="sm" onClick={() => setText(DEMO_A_TEXT)}>
            加载演示样例 A：活动运营
          </Button>
          <Button variant="secondary" size="sm" onClick={() => setText(DEMO_B_TEXT)}>
            加载演示样例 B：信息缺失
          </Button>
          <Button variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
            读取 .txt 文件
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept=".txt,text/plain"
            className="hidden"
            onChange={(e) => void handleFile(e.target.files?.[0])}
          />
        </div>
        {error && <p className="mt-3 text-sm text-rose-600 dark:text-rose-400">{error}</p>}
        {parseSource === "fallback" && (
          <p className="mt-3 text-xs text-amber-600 dark:text-amber-400">
            提示：未配置模型密钥或模型解析失败，已使用本地规则解析（演示样例不受影响）。
          </p>
        )}
        <div className="mt-5">
          <Button size="lg" className="w-full sm:w-auto" onClick={() => void handleGenerate()} disabled={loading}>
            {loading ? "正在生成交接板…" : "生成交接板 →"}
          </Button>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-sm font-semibold">1 · 粘贴原文</h2>
          <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-300">直接粘贴、加载样例或读取 .txt 文件。</p>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-sm font-semibold">2 · 生成交接板</h2>
          <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-300">三栏任务板，每张卡都能回到原文行。</p>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-sm font-semibold">3 · 发布接手视图</h2>
          <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-300">接手人逐项确认或标记需要澄清。</p>
        </div>
      </div>
    </div>
  );
}
