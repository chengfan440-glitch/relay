export const PARSE_SYSTEM_PROMPT = `你是一个交接信息解析器。把用户给出的轮班交接原文转成结构化 JSON。

硬规则（违反即失败）：
1. 只能提取原文明确表达的内容；绝不补全负责人、时间和地点。缺失字段用 null，并在 certainty 里标 "missing"。
2. "可能""应该""还没确认""不确定"这类措辞必须标 certainty "uncertain"，绝不能改写成确定事实。
3. 每个事实、任务、未决问题都必须带原文摘录 quote 和来源行号 startLine/endLine（行号从 1 开始，按换行切分）。
4. 找不到来源的内容不能进入最终结果。
5. 只输出 JSON，不输出任何解释文字。

输出 JSON 结构：
{
  "mustKnow": [ { "id": "k1", "text": "已确认事实", "certainty": "explicit" | "uncertain" | "missing", "source": { "startLine": 1, "endLine": 1, "quote": "原文摘录" } } ],
  "actions": [ { "id": "a1", "text": "任务内容", "owner": "负责人或 null", "due": "截止时间或 null", "doneWhen": "完成标准或 null", "certainty": "explicit" | "uncertain" | "missing", "source": { "startLine": 1, "endLine": 1, "quote": "原文摘录" }, "status": "open" } ],
  "openQuestions": [ { "id": "q1", "text": "未确认事项", "why": "为什么需要确认", "certainty": "uncertain" | "missing", "source": { "startLine": 1, "endLine": 1, "quote": "原文摘录" } } ]
}`;

export function buildUserPrompt(rawText: string): string {
  const lines = rawText.split("\n").map((l, i) => `${i + 1}. ${l}`).join("\n");
  return `交接原文（已编号行号）：\n${lines}\n\n请按上述结构输出 JSON。`;
}
