import { z } from "zod";

export const CertaintySchema = z.enum(["explicit", "uncertain", "missing"]);
export type Certainty = z.infer<typeof CertaintySchema>;

export const SourceSchema = z.object({
  startLine: z.number().int().min(1),
  endLine: z.number().int().min(1),
  quote: z.string().min(1),
});
export type Source = z.infer<typeof SourceSchema>;

export const ActionSchema = z.object({
  id: z.string().min(1),
  text: z.string().min(1),
  owner: z.string().nullable(),
  due: z.string().nullable(),
  doneWhen: z.string().nullable(),
  certainty: CertaintySchema,
  source: SourceSchema,
  status: z.enum(["open", "acknowledged", "needs_clarification"]),
});
export type Action = z.infer<typeof ActionSchema>;

export const MustKnowSchema = z.object({
  id: z.string().min(1),
  text: z.string().min(1),
  certainty: CertaintySchema,
  source: SourceSchema,
});
export type MustKnow = z.infer<typeof MustKnowSchema>;

export const OpenQuestionSchema = z.object({
  id: z.string().min(1),
  text: z.string().min(1),
  why: z.string().min(1),
  certainty: CertaintySchema,
  source: SourceSchema,
});
export type OpenQuestion = z.infer<typeof OpenQuestionSchema>;

export const HandoffBoardSchema = z.object({
  mustKnow: z.array(MustKnowSchema),
  actions: z.array(ActionSchema),
  openQuestions: z.array(OpenQuestionSchema),
});
export type HandoffBoard = z.infer<typeof HandoffBoardSchema>;
