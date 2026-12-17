import { portfolioKnowledge } from "@/data/portfolio-knowledge";

export function selectPortfolioRecords(question: string, previous: string[]) {
  const terms = [question, ...previous].join(" ").toLowerCase().match(/\w{3,}/g) ?? [];
  return portfolioKnowledge.map(record => {
    const content = `${record.title} ${record.text}`.toLowerCase();
    return { record, score: terms.filter(term => content.includes(term)).length };
  }).sort((a, b) => b.score - a.score).map(item => item.record);
}
