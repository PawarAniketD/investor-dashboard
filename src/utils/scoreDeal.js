
export function scoreDeal(deal, preferences) {
  let score = 0;
  if (deal.industry === preferences.industry) score += 25;
  if (deal.risk === preferences.risk) score += 25;
  if (deal.amountRequired <= preferences.budget) score += 25;
  score += Math.min(25, deal.roi); // higher ROI = more points, capped at 25
  return score;
}
