import type { HandoffBoard } from "./schema";
import { DEMO_A_BOARD, DEMO_B_BOARD, ruleBasedParse } from "./fallback";

export type ParseResult = {
  board: HandoffBoard;
  /** "demo" = 预置样例结果；"fallback" = 本地规则解析 */
  source: "demo" | "fallback";
};

export const DEMO_A_TEXT = `主舞台 19:30 前要完成音响测试。
供应商说下午 5 点回电，但还没回。
小李可能去取钥匙。
备用麦克风在储物柜，柜码没有写在这条交接里。
赞助商 B 展位的电源线还没确认。`;

export const DEMO_B_TEXT = `明天下午的场地布置还没人接手。
灯光负责人可能请假了，不确定谁替。
音响线材清单在群里，但没人核对过数量。
签到台的桌子下午 3 点前要摆好，负责人还没定。
备用电源插排可能在仓库，也可能在车上。`;

/**
 * 解析交接原文（静态版：全部在浏览器本地解析）。
 * - 预置样例 A/B：直接返回预置结果，1 秒内完成。
 * - 其他文本：直接调本地规则解析（与服务端路由原来用的同一份 lib/fallback）。
 * 静态导出没有服务端 API 路由，OpenAI 路径已去掉。
 */
export async function parseHandoff(rawText: string): Promise<ParseResult> {
  const normalized = rawText.trim();
  if (normalized === DEMO_A_TEXT.trim()) {
    return { board: DEMO_A_BOARD, source: "demo" };
  }
  if (normalized === DEMO_B_TEXT.trim()) {
    return { board: DEMO_B_BOARD, source: "demo" };
  }
  return { board: ruleBasedParse(rawText), source: "fallback" };
}
