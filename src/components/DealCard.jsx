import React from "react";
import { Link } from "react-router-dom";
import Card from "./Card";
import RiskBadge from "./RiskBadge";
import { formatMoney } from "../utils/formatMoney";
import { useInvestments } from "../context/InvestmentsContext";

export default function DealCard({ deal }) {
  const { interested, toggleInterest } = useInvestments();
  const isSaved = interested.includes(deal.id);

  return (
    <Card className="deal-card">
      <div className="deal-card-header">
        <h4>{deal.company}</h4>
        <button
          className={"save-btn" + (isSaved ? " saved" : "")}
          onClick={() => toggleInterest(deal.id)}
          aria-label="Save deal"
        >
          {isSaved ? true : false}
        </button>
      </div>
      <p className="deal-meta">{deal.industry} · {deal.stage}</p>
      <div className="deal-tags">
        <RiskBadge risk={deal.risk} />
        <span className="roi-tag">{deal.roi}% ROI</span>
      </div>
      <p className="deal-amount">Needs {formatMoney(deal.amountRequired)}</p>
      <Link to={`/deal/${deal.id}`} className="view-link">View details →</Link>
    </Card>
  );
}
