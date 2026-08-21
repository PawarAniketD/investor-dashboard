import React from "react";
import StatCard from "../components/StatCard";
import Card from "../components/Card";
import { MOCK_DEALS } from "../data/mockDeals";
import { MOCK_INVESTORS } from "../data/mockInvestors";
import { formatMoney } from "../utils/formatMoney";


const GROWTH_DATA = [
  { month: "Jan", invested: 120000 },
  { month: "Feb", invested: 180000 },
  { month: "Mar", invested: 240000 },
  { month: "Apr", invested: 300000 },
  { month: "May", invested: 410000 },
  { month: "Jun", invested: 460000 },
  { month: "Jul", invested: 520000 },
];

export default function Corporate() {
  const totalRaised = MOCK_DEALS.reduce((sum, d) => sum + d.fundedAmount, 0);
  const conversionRate = ((MOCK_INVESTORS.length / (MOCK_INVESTORS.length + 5)) * 100).toFixed(0);

  return (
    <div className="page">
      <h2>Corporate View</h2>

      <div className="stat-grid">
        <StatCard label="Total Funding Raised" value={formatMoney(totalRaised)} />
        <StatCard label="Investor Count" value={MOCK_INVESTORS.length} />
        <StatCard label="Conversion Rate" value={`${conversionRate}%`} />
      </div>

      <Card className="list-card">
        <h3>Funding trend (by month)</h3>
        <ul className="simple-list">
          {GROWTH_DATA.map((row) => (
            <li key={row.month}>
              <span>{row.month}</span>
              <span>{formatMoney(row.invested)}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
