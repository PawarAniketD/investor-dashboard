import React, { useState, useMemo } from "react";
import Card from "../components/Card";
import RiskBadge from "../components/RiskBadge";
import { MOCK_DEALS, INDUSTRIES, RISK_LEVELS } from "../data/mockDeals";
import { scoreDeal } from "../utils/scoreDeal";
import { formatMoney } from "../utils/formatMoney";

export default function Recommendations() {
  const [prefs, setPrefs] = useState({ industry: "Fintech", risk: "Medium", budget: 1000000 });


  const ranked = useMemo(() => {
    return MOCK_DEALS
      .map((deal) => ({ ...deal, score: scoreDeal(deal, prefs) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);
  }, [prefs]);

  return (
    <div className="page">
      <h2>Recommended for you</h2>

      <Card className="filter-bar">
        <span>Looking for:</span>
        <select value={prefs.industry} onChange={(e) => setPrefs((p) => ({ ...p, industry: e.target.value }))}>
          {INDUSTRIES.map((i) => <option key={i}>{i}</option>)}
        </select>
        <select value={prefs.risk} onChange={(e) => setPrefs((p) => ({ ...p, risk: e.target.value }))}>
          {RISK_LEVELS.map((r) => <option key={r}>{r}</option>)}
        </select>
        <select value={prefs.budget} onChange={(e) => setPrefs((p) => ({ ...p, budget: Number(e.target.value) }))}>
          <option value={500000}>Budget: up to ₹5 Lakh</option>
          <option value={1000000}>Budget: up to ₹10 Lakh</option>
          <option value={2000000}>Budget: up to ₹20 Lakh</option>
        </select>
      </Card>

      <div className="deal-grid">
        {ranked.map((deal) => (
          <Card key={deal.id} className="deal-card">
            <div className="deal-card-header">
              <h4>{deal.company}</h4>
              <span className="score-tag">{deal.score}% match</span>
            </div>
            <p className="deal-meta">{deal.industry}</p>
            <RiskBadge risk={deal.risk} />
            <p className="deal-amount">{deal.roi}% ROI · {formatMoney(deal.amountRequired)}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
