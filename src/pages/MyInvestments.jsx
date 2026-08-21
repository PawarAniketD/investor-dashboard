import React from "react";
import DealCard from "../components/DealCard";
import { MOCK_DEALS } from "../data/mockDeals";
import { useInvestments } from "../context/InvestmentsContext";

export default function MyInvestments() {
  const { interested } = useInvestments();
  const deals = MOCK_DEALS.filter((d) => interested.includes(d.id));

  return (
    <div className="page">
      <h2>My Investments</h2>

      {deals.length === 0 ? (
        <p className="status-text">
          You haven't saved any deals yet.
        </p>
      ) : (
        <div className="deal-grid">
          {deals.map((deal) => (
            <DealCard key={deal.id} deal={deal} />
          ))}
        </div>
      )}
    </div>
  );
}
