function generateInvestors(count) {
  const investors = [];
  for (let i = 1; i <= count; i++) {
    investors.push({
      id: i,
      name: `Investor ${i}`,
      totalInvested: 200000 + (i % 8) * 150000,
      dealsBacked: 2 + (i % 6),
    });
  }
  return investors;
}

export const MOCK_INVESTORS = generateInvestors(12);
