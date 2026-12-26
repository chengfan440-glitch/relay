"use client";

import { Suspense } from "react";
import dynamic from "next/dynamic";

const ShareContent = dynamic(() => import("@/components/ShareContent").then((m) => m.ShareContent), {
  ssr: false,
  loading: () => <p className="text-sm text-zinc-500">正在加载接手视图…</p>,
});

export default function SharePage() {
  return (
    <Suspense fallback={<p className="text-sm text-zinc-500">正在加载接手视图…</p>}>
      <ShareContent />
    </Suspense>
  );
}
