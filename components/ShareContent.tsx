"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { decodeShare, loadBoard } from "@/lib/shareState";
import { ReceiverView } from "@/components/ReceiverView";
import { Button } from "@/components/ui/button";

/** 接手视图内容：只在客户端渲染，用惰性初始 state 读取链接或本地交接板。 */
export function ShareContent() {
  const searchParams = useSearchParams();
  const [initial] = useState(() => {
    const d = searchParams.get("d");
    if (d) {
      const decoded = decodeShare(d);
      if (decoded) return { board: decoded.board, rawText: decoded.rawText };
    }
    // 无链接参数时，退回本机 localStorage 的最新交接板
    return loadBoard();
  });
  const { board, rawText } = initial;

  if (!board) {
    return (
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-2xl font-bold">找不到这份交接</h1>
        <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
          分享链接无效或已过期。请让交接人重新发布，或回到首页生成一份新的交接板。
        </p>
        <div className="mt-6">
          <Link href="/">
            <Button>回到首页</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">接手视图</h1>
      <p className="mt-1 mb-6 text-sm text-zinc-600 dark:text-zinc-300">
        请逐项确认你已了解的内容；不清楚的项请标记“需要澄清”。
      </p>
      <ReceiverView board={board} rawText={rawText} />
    </div>
  );
}
