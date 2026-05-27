export function calculateScore(issues: any[]) {
  let score = 100;

  for (const issue of issues) {
    score -= issue.risk;
  }

  return Math.max(0, Math.round(score));
}