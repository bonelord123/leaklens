import { crawlPage } from "./crawler";
import { getRules } from "./rules";
import { calculateScore } from "./score";

export async function analyzeWebsite(url: string) {
  const html = await crawlPage(url);

  const rules = getRules();

  const issues: any[] = [];

  for (const rule of rules) {
    const found = html.includes(
      rule.keyword.toLowerCase()
    );

    if (!found) {
      issues.push({
        title: rule.title,
        description: rule.description,
        risk: rule.risk
      });
    }
  }

  const score = calculateScore(issues);

  return {
    score,
    issues
  };
}