"use client";

import dynamic from "next/dynamic";

const WorkspaceContent = dynamic(() => import("@/components/WorkspaceContent").then((m) => m.WorkspaceContent), {
  ssr: false,
  loading: () => <p className="text-sm text-zinc-500">正在加载交接板…</p>,
});

export default function WorkspacePage() {
  return <WorkspaceContent />;
}
