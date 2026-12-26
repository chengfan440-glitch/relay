import { NextResponse } from "next/server";
import { HandoffBoardSchema } from "@/lib/schema";
import { buildUserPrompt, PARSE_SYSTEM_PROMPT } from "@/lib/prompt";
import { ruleBasedParse } from "@/lib/fallback";

export const runtime = "nodejs";
export const maxDuration = 30;

/**
 * POST /api/parse
 * 有 OPENAI_API_KEY 时走 OpenAI Responses API 结构化 JSON 输出；
 * 无密钥或调用失败时，降级为本地规则解析（绝不报错中断演示）。
 */
export async function POST(req: Request) {
  let text = "";
  try {
    const body = await req.json();
    text = typeof body?.text === "string" ? body.text : "";
  } catch {
    return NextResponse.json({ error: "请求体不是合法 JSON" }, { status: 400 });
  }
  if (!text.trim()) {
    return NextResponse.json({ error: "交接原文为空" }, { status: 400 });
  }
  if (text.length > 20000) {
    return NextResponse.json({ error: "交接原文过长（上限 20000 字符）" }, { status: 400 });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ board: ruleBasedParse(text), source: "fallback", note: "未配置 OPENAI_API_KEY，使用本地规则解析" });
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    const res = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
        input: [
          { role: "system", content: PARSE_SYSTEM_PROMPT },
          { role: "user", content: buildUserPrompt(text) },
        ],
        text: {
          format: {
            type: "json_schema",
            name: "handoff_board",
            strict: true,
            schema: {
              type: "object",
              additionalProperties: false,
              required: ["mustKnow", "actions", "openQuestions"],
              properties: {
                mustKnow: {
                  type: "array",
                  items: {
                    type: "object",
                    additionalProperties: false,
                    required: ["id", "text", "certainty", "source"],
                    properties: {
                      id: { type: "string" },
                      text: { type: "string" },
                      certainty: { type: "string", enum: ["explicit", "uncertain", "missing"] },
                      source: {
                        type: "object",
                        additionalProperties: false,
                        required: ["startLine", "endLine", "quote"],
                        properties: {
                          startLine: { type: "integer", minimum: 1 },
                          endLine: { type: "integer", minimum: 1 },
                          quote: { type: "string" },
                        },
                      },
                    },
                  },
                },
                actions: {
                  type: "array",
                  items: {
                    type: "object",
                    additionalProperties: false,
                    required: ["id", "text", "owner", "due", "doneWhen", "certainty", "source", "status"],
                    properties: {
                      id: { type: "string" },
                      text: { type: "string" },
                      owner: { type: ["string", "null"] },
                      due: { type: ["string", "null"] },
                      doneWhen: { type: ["string", "null"] },
                      certainty: { type: "string", enum: ["explicit", "uncertain", "missing"] },
                      source: {
                        type: "object",
                        additionalProperties: false,
                        required: ["startLine", "endLine", "quote"],
                        properties: {
                          startLine: { type: "integer", minimum: 1 },
                          endLine: { type: "integer", minimum: 1 },
                          quote: { type: "string" },
                        },
                      },
                      status: { type: "string", enum: ["open", "acknowledged", "needs_clarification"] },
                    },
                  },
                },
                openQuestions: {
                  type: "array",
                  items: {
                    type: "object",
                    additionalProperties: false,
                    required: ["id", "text", "why", "certainty", "source"],
                    properties: {
                      id: { type: "string" },
                      text: { type: "string" },
                      why: { type: "string" },
                      certainty: { type: "string", enum: ["explicit", "uncertain", "missing"] },
                      source: {
                        type: "object",
                        additionalProperties: false,
                        required: ["startLine", "endLine", "quote"],
                        properties: {
                          startLine: { type: "integer", minimum: 1 },
                          endLine: { type: "integer", minimum: 1 },
                          quote: { type: "string" },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      }),
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`OpenAI API ${res.status}`);
    const data = await res.json();
    const textOut: string | undefined = data?.output
      ?.flatMap((o: { content?: { text?: string }[] }) => o.content ?? [])
      ?.map((c: { text?: string }) => c.text ?? "")
      .join("");
    if (!textOut) throw new Error("模型返回为空");
    const parsed = HandoffBoardSchema.safeParse(JSON.parse(textOut));
    if (!parsed.success) throw new Error("模型返回未通过 Zod 校验");
    return NextResponse.json({ board: parsed.data, source: "api" });
  } catch {
    return NextResponse.json({ board: ruleBasedParse(text), source: "fallback", note: "模型解析失败，已降级为本地规则解析" });
  }
}
