import type { HandoffBoard } from "./schema";

export const STORAGE_KEY = "relay-board-v1";
export const RAW_TEXT_KEY = "relay-raw-text-v1";

export function saveBoard(board: HandoffBoard, rawText: string) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(board));
    localStorage.setItem(RAW_TEXT_KEY, rawText);
  } catch {
    // localStorage 不可用时静默失败，分享链接仍可用
  }
}

export function loadBoard(): { board: HandoffBoard | null; rawText: string } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const rawText = localStorage.getItem(RAW_TEXT_KEY) ?? "";
    return { board: raw ? (JSON.parse(raw) as HandoffBoard) : null, rawText };
  } catch {
    return { board: null, rawText: "" };
  }
}

/** 把交接板编码进 URL（base64url），供 /share 页面读取。 */
export function encodeShare(board: HandoffBoard, rawText: string): string {
  const payload = JSON.stringify({ board, rawText });
  const b64 = btoa(unescape(encodeURIComponent(payload)));
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodeShare(encoded: string): { board: HandoffBoard; rawText: string } | null {
  try {
    const b64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
    const json = decodeURIComponent(escape(atob(b64)));
    const parsed = JSON.parse(json);
    return { board: parsed.board as HandoffBoard, rawText: parsed.rawText ?? "" };
  } catch {
    return null;
  }
}
