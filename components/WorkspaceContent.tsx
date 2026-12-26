"use client";

import { useState } from "react";
import Link from "next/link";
import { encodeShare, loadBoard } from "@/lib/shareState";
import { HandoffBoard } from "@/components/HandoffBoard";
import { Button } from "@/components/ui/button";

/** 工作区内容：只在客户端渲染（localStorage 依赖），用惰性初始 state 读取交接板。 */
export function WorkspaceContent() {
  const [initial] = useState(() => loadBoard());
  const { board, rawText } = initial;
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (!board) {
    return (
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-2xl font-bold">还没有交接板</h1>
        <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
          请先在首页粘贴交接原文并点击“生成交接板”。
        </p>
        <div className="mt-6">
          <Link href="/">
            <Button>回到首页</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handlePublish = () => {
    const encoded = encodeShare(board, rawText);
    const url = `${window.location.origin}/share?d=${encoded}`;
    setShareUrl(url);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">交接板</h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
            点击任意卡片的来源区域，可在抽屉里看到对应的原文行。
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/">
            <Button variant="outline">重新输入</Button>
          </Link>
          <Button onClick={handlePublish}>发布交接</Button>
        </div>
      </div>

      {shareUrl && (
        <div className="mb-6 rounded-xl border border-emerald-300 bg-emerald-50 p-4 dark:border-emerald-700 dark:bg-emerald-950/40">
          <p className="text-sm font-medium text-emerald-900 dark:text-emerald-100">接手视图已生成（演示级分享链接，数据编码在链接中）</p>
          <p className="mt-1 break-all text-xs text-emerald-800 dark:text-emerald-200">{shareUrl}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button size="sm" onClick={() => void handleCopy()}>
              {copied ? "已复制 ✓" : "复制分享链接"}
            </Button>
            <Link href={`/share?d=${encodeURIComponent(shareUrl.split("?d=")[1])}`}>
              <Button size="sm" variant="outline">
                打开接手视图 →
              </Button>
            </Link>
          </div>
        </div>
      )}

      <HandoffBoard board={board} rawText={rawText} />
    </div>
  );
}
