import React from "react";
import StatCard from "../components/StatCard";
import Card from "../components/Card";
import { MOCK_DEALS, INDUSTRIES, RISK_LEVELS } from "../data/mockDeals";
import { MOCK_INVESTORS } from "../data/mockInvestors";
import { formatMoney } from "../utils/formatMoney";

export default function Overview() {
  const totalInvested = MOCK_DEALS.reduce((sum, d) => sum + d.fundedAmount, 0);
  const avgRoi = (MOCK_DEALS.reduce((sum, d) => sum + d.roi, 0) / MOCK_DEALS.length).toFixed(1);

  //counting deals per industry
  const industryCounts = INDUSTRIES.map((name) => ({
    name,
    count: MOCK_DEALS.filter((d) => d.industry === name).length,
  }));

  //  number of deals
  const riskCounts = RISK_LEVELS.map((risk) => ({
    risk,
    count: MOCK_DEALS.filter((d) => d.risk === risk).length,
  }));

  return (
    <div className="page">
      <h2>Overview</h2>

      <div className="stat-grid">
        <StatCard label="Total Invested" value={formatMoney(totalInvested)} />
        <StatCard label="Active Deals" value={MOCK_DEALS.length} />
        <StatCard label="Avg. ROI" value={`${avgRoi}%`} />
        <StatCard label="Investors" value={MOCK_INVESTORS.length} />
      </div>

      <div className="two-col">
        <Card className="list-card">
          <h3>Deals by industry</h3>
          <ul className="simple-list">
            {industryCounts.map((row) => (
              <li key={row.name}>
                <span>{row.name}</span>
                <span>{row.count} deals</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="list-card">
          <h3>Deals by risk level</h3>
          <ul className="simple-list">
            {riskCounts.map((row) => (
              <li key={row.risk}>
                <span>{row.risk}</span>
                <span>{row.count} deals</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
