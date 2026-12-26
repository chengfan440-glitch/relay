import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Relay 接棒 — 带证据的轮班交接",
  description: "把小团队混乱的轮班交接原文，变成带原文证据、明确未决问题和可确认状态的下一步任务板。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-CN" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
            <Link href="/" className="text-lg font-bold tracking-tight">
              Relay <span className="text-zinc-500 dark:text-zinc-400">接棒</span>
            </Link>
            <p className="hidden text-xs text-zinc-500 sm:block dark:text-zinc-400">
              每张卡都有原文证据；缺失就写“未指定”，绝不编造。
            </p>
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>
        <footer className="border-t border-zinc-200 py-6 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
          Relay 接棒 · Silicon Valley Buildathon 原型 · 分享视图为演示级本地状态，不做账号与实时协作
        </footer>
      </body>
    </html>
  );
}
