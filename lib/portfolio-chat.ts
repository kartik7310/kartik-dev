import type { portfolioKnowledge } from "@/data/portfolio-knowledge";

export const maxPreviousQuestions = 3;
export const maxQuestionLength = 500;
export type ChatReply = { answer: string; sources: typeof portfolioKnowledge };
