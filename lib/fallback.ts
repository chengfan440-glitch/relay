import type { HandoffBoard } from "./schema";

/** 预置解析结果：样例 A（方案 §1.2 活动运营样例，5 行）。 */
export const DEMO_A_BOARD: HandoffBoard = {
  mustKnow: [
    {
      id: "k1",
      text: "主舞台音响测试须在 19:30 前完成。",
      certainty: "explicit",
      source: { startLine: 1, endLine: 1, quote: "主舞台 19:30 前要完成音响测试。" },
    },
    {
      id: "k2",
      text: "供应商承诺下午 5 点回电，但至今未回。",
      certainty: "explicit",
      source: { startLine: 2, endLine: 2, quote: "供应商说下午 5 点回电，但还没回。" },
    },
    {
      id: "k3",
      text: "备用麦克风放在储物柜里，但柜码不在交接原文中。",
      certainty: "missing",
      source: { startLine: 4, endLine: 4, quote: "备用麦克风在储物柜，柜码没有写在这条交接里。" },
    },
  ],
  actions: [
    {
      id: "a1",
      text: "完成主舞台音响测试",
      owner: null,
      due: "19:30 前",
      doneWhen: "音响测试通过，无杂音",
      certainty: "explicit",
      source: { startLine: 1, endLine: 1, quote: "主舞台 19:30 前要完成音响测试。" },
      status: "open",
    },
    {
      id: "a2",
      text: "跟进供应商回电",
      owner: null,
      due: "下午 5 点",
      doneWhen: "收到供应商回电并记录结果",
      certainty: "explicit",
      source: { startLine: 2, endLine: 2, quote: "供应商说下午 5 点回电，但还没回。" },
      status: "open",
    },
    {
      id: "a3",
      text: "小李去取钥匙",
      owner: "小李",
      due: null,
      doneWhen: "钥匙拿到手并确认数量",
      certainty: "uncertain",
      source: { startLine: 3, endLine: 3, quote: "小李可能去取钥匙。" },
      status: "open",
    },
    {
      id: "a4",
      text: "确认赞助商 B 展位的电源线",
      owner: null,
      due: null,
      doneWhen: "电源线到位且通电测试通过",
      certainty: "uncertain",
      source: { startLine: 5, endLine: 5, quote: "赞助商 B 展位的电源线还没确认。" },
      status: "open",
    },
  ],
  openQuestions: [
    {
      id: "q1",
      text: "备用麦克风储物柜的柜码是多少？",
      why: "原文明确说柜码没有写在交接里，取不到备用麦克风。",
      certainty: "missing",
      source: { startLine: 4, endLine: 4, quote: "备用麦克风在储物柜，柜码没有写在这条交接里。" },
    },
    {
      id: "q2",
      text: "小李是否确认去取钥匙？",
      why: "原文只说“可能”，没有确认，需要本人确认。",
      certainty: "uncertain",
      source: { startLine: 3, endLine: 3, quote: "小李可能去取钥匙。" },
    },
    {
      id: "q3",
      text: "赞助商 B 展位电源线的状态如何？",
      why: "原文只说还没确认，不知道是没到货、没接线还是没测试。",
      certainty: "uncertain",
      source: { startLine: 5, endLine: 5, quote: "赞助商 B 展位的电源线还没确认。" },
    },
  ],
};

/** 预置解析结果：样例 B（故意缺负责人、模糊时间、未确认事项）。 */
export const DEMO_B_BOARD: HandoffBoard = {
  mustKnow: [
    {
      id: "k1",
      text: "明天下午的场地布置目前还没人接手。",
      certainty: "missing",
      source: { startLine: 1, endLine: 1, quote: "明天下午的场地布置还没人接手。" },
    },
    {
      id: "k2",
      text: "签到台的桌子须在下午 3 点前摆好。",
      certainty: "explicit",
      source: { startLine: 4, endLine: 4, quote: "签到台的桌子下午 3 点前要摆好，负责人还没定。" },
    },
  ],
  actions: [
    {
      id: "a1",
      text: "明天下午场地布置",
      owner: null,
      due: "明天下午",
      doneWhen: "场地按布置图完成",
      certainty: "missing",
      source: { startLine: 1, endLine: 1, quote: "明天下午的场地布置还没人接手。" },
      status: "open",
    },
    {
      id: "a2",
      text: "核对音响线材清单数量",
      owner: null,
      due: null,
      doneWhen: "清单数量与实物逐项核对一致",
      certainty: "uncertain",
      source: { startLine: 3, endLine: 3, quote: "音响线材清单在群里，但没人核对过数量。" },
      status: "open",
    },
    {
      id: "a3",
      text: "摆好签到台的桌子",
      owner: null,
      due: "下午 3 点前",
      doneWhen: "桌子就位并稳固",
      certainty: "missing",
      source: { startLine: 4, endLine: 4, quote: "签到台的桌子下午 3 点前要摆好，负责人还没定。" },
      status: "open",
    },
  ],
  openQuestions: [
    {
      id: "q1",
      text: "灯光负责人是否请假？如果请假，谁来替？",
      why: "原文只说“可能请假了”，替班人也不确定。",
      certainty: "uncertain",
      source: { startLine: 2, endLine: 2, quote: "灯光负责人可能请假了，不确定谁替。" },
    },
    {
      id: "q2",
      text: "备用电源插排到底在仓库还是在车上？",
      why: "原文给出两个可能位置，没有确定答案。",
      certainty: "uncertain",
      source: { startLine: 5, endLine: 5, quote: "备用电源插排可能在仓库，也可能在车上。" },
    },
    {
      id: "q3",
      text: "音响线材清单的数量是否已核对？",
      why: "原文明确说没人核对过数量，缺货风险未知。",
      certainty: "missing",
      source: { startLine: 3, endLine: 3, quote: "音响线材清单在群里，但没人核对过数量。" },
    },
  ],
};

/**
 * 通用本地 fallback：按行切分，用关键词规则分类。
 * 绝不编造负责人与时间；凡是“可能/还没/不确定/没人/没定”一律标不确定或缺失。
 */
export function ruleBasedParse(rawText: string): HandoffBoard {
  const lines = rawText
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
  const uncertainRe = /可能|也许|大概|不确定|还没确认|未确认|还没回|还没|不一定/;
  const missingRe = /没人|还没定|没有写|没写|缺|未定|不知道|不清楚/;
  const board: HandoffBoard = { mustKnow: [], actions: [], openQuestions: [] };

  lines.forEach((line, i) => {
    const n = i + 1;
    const source = { startLine: n, endLine: n, quote: line };
    const certainty = missingRe.test(line)
      ? "missing"
      : uncertainRe.test(line)
        ? "uncertain"
        : "explicit";
    if (uncertainRe.test(line) || missingRe.test(line)) {
      board.openQuestions.push({
        id: `q${n}`,
        text: line.replace(/[。；;]$/, ""),
        why: "原文措辞不确定或信息缺失，需要人工确认。",
        certainty,
        source,
      });
    }
    board.mustKnow.push({ id: `k${n}`, text: line, certainty, source });
    if (/要|须|需|前|完成|确认|核对|取|摆|布置|跟进|去/.test(line)) {
      board.actions.push({
        id: `a${n}`,
        text: line.replace(/[。；;]$/, ""),
        owner: null,
        due: null,
        doneWhen: null,
        certainty,
        source,
        status: "open",
      });
    }
  });
  return board;
}
