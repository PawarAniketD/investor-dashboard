export const INDUSTRIES = ["Fintech", "Healthtech", "SaaS", "E-commerce", "CleanTech", "EdTech"];
export const RISK_LEVELS = ["Low", "Medium", "High"];
export const STAGES = ["Seed", "Series A", "Series B", "Growth"];

function generateDeals(count) {
  const deals = [];
  for (let i = 1; i <= count; i++) {
    const industry = INDUSTRIES[i % INDUSTRIES.length];
    const risk = RISK_LEVELS[i % RISK_LEVELS.length];
    const amountRequired = 100000 + (i % 20) * 75000;
    const fundedPercent = 0.2 + ((i * 7) % 80) / 100;

    deals.push({
      id: i,
      company: `${industry.slice(0, 4)} ${["Labs", "Works", "Hub", "Co", "Group"][i % 5]} ${i}`,
      industry,
      risk,
      stage: STAGES[i % STAGES.length],
      roi: 6 + ((i * 3) % 25),
      amountRequired,
      fundedAmount: Math.round(amountRequired * fundedPercent),
      foundedYear: 2014 + (i % 10),
      description: "A growinng company looking for funding to expand its product and reach more customers.",
    });
  }
  return deals;
}

export const MOCK_DEALS = generateDeals(40);
