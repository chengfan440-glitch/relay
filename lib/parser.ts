import type { HandoffBoard } from "./schema";
import { HandoffBoardSchema } from "./schema";
import { DEMO_A_BOARD, DEMO_B_BOARD, ruleBasedParse } from "./fallback";

export type ParseResult = {
  board: HandoffBoard;
  /** "demo" = 预置样例结果；"api" = 模型解析；"fallback" = 本地规则解析 */
  source: "demo" | "api" | "fallback";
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
 * 解析交接原文。
 * - 预置样例 A/B：直接返回预置结果，1 秒内完成，不依赖任何 API。
 * - 其他文本：先调服务端 /api/parse（有 OPENAI_API_KEY 时走模型），
 *   失败或无密钥时自动降级为本地规则解析。
 */
export async function parseHandoff(rawText: string): Promise<ParseResult> {
  const normalized = rawText.trim();
  if (normalized === DEMO_A_TEXT.trim()) {
    return { board: DEMO_A_BOARD, source: "demo" };
  }
  if (normalized === DEMO_B_TEXT.trim()) {
    return { board: DEMO_B_BOARD, source: "demo" };
  }
  try {
    const res = await fetch("/api/parse", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: rawText }),
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) {
      const json = await res.json();
      const parsed = HandoffBoardSchema.safeParse(json.board);
      if (parsed.success) {
        return { board: parsed.data, source: "api" };
      }
    }
  } catch {
    // 网络/超时/解析失败 → 本地 fallback
  }
  return { board: ruleBasedParse(rawText), source: "fallback" };
}
