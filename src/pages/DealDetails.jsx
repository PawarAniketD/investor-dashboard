import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Card from "../components/Card";
import RiskBadge from "../components/RiskBadge";
import { dealService } from "../services/dealService";
import { formatMoney } from "../utils/formatMoney";

export default function DealDetails() {
  const { id } = useParams();
  const [deal, setDeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("financials");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    dealService.getDealById(id).then((d) => {
      if (!cancelled) {
        setDeal(d);
        setLoading(false);
      }
    });
    return () => { cancelled = true; };
  }, [id]);

  if (loading || !deal) return <p className="status-text">Loading deal...</p>;

  const projection = [1, 2, 3].map((year) => ({
    year,
    value: Math.round(deal.amountRequired * Math.pow(1 + deal.roi / 100, year)),
  }));

  return (
    <div className="page">
      <Link to="/explore" className="back-link">← Back to Explore</Link>

      <Card className="details-card">
        <h2>{deal.company}</h2>
        <p className="deal-meta">{deal.industry} · Founded {deal.foundedYear}</p>
        <p>{deal.description}</p>

        <div className="tab-row">
          <button className={tab === "financials" ? "tab active" : "tab"} onClick={() => setTab("financials")}>Financials</button>
          <button className={tab === "risk" ? "tab active" : "tab"} onClick={() => setTab("risk")}>Risk</button>
        </div>

        {tab === "financials" && (
          <div className="tab-panel">
            <ul className="simple-list">
              <li><span>Amount required</span><span>{formatMoney(deal.amountRequired)}</span></li>
              <li><span>Already funded</span><span>{formatMoney(deal.fundedAmount)}</span></li>
              <li><span>Expected ROI</span><span>{deal.roi}%</span></li>
              <li><span>Stage</span><span>{deal.stage}</span></li>
            </ul>

            <h4>3-year projected value</h4>
            <ul className="simple-list">
              {projection.map((p) => (
                <li key={p.year}><span>Year {p.year}</span><span>{formatMoney(p.value)}</span></li>
              ))}
            </ul>
          </div>
        )}

        {tab === "risk" && (
          <div className="tab-panel">
            <RiskBadge risk={deal.risk} />
            <p>
              This deal is rated {deal.risk} risk. Lower-risk deals tend to have steadier,
              more predictable returns, while higher-risk deals can offer higher ROI but
              with more uncertainty.
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}
