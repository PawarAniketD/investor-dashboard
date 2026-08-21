import React, { useState, useEffect, useMemo } from "react";
import DealCard from "../components/DealCard";
import Card from "../components/Card";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import { useDeals } from "../hooks/useDeals";
import { INDUSTRIES, RISK_LEVELS } from "../data/mockDeals";

export default function DealExplorer() {
  const [searchInput, setSearchInput] = useState("");
  const [industry, setIndustry] = useState("All");
  const [risk, setRisk] = useState("All");
  const [sort, setSort] = useState("roiDesc");
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebouncedValue(searchInput, 400);

  const filters = useMemo(
    () => ({ search: debouncedSearch, industry, risk }),
    [debouncedSearch, industry, risk]
  );

  useEffect(() => {
    setPage(1);
  }, [filters, sort]);

  const { items, total, loading, error } = useDeals({ filters, sort, page });
  const pageSize = 8;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="page">
      <h2>Explore Deals</h2>

      <Card className="filter-bar">
        <input
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search company name..."
          className="text-input"
        />
        <select value={industry} onChange={(e) => setIndustry(e.target.value)}>
          <option>All</option>
          {INDUSTRIES.map((i) => <option key={i}>{i}</option>)}
        </select>
        <select value={risk} onChange={(e) => setRisk(e.target.value)}>
          <option>All</option>
          {RISK_LEVELS.map((r) => <option key={r}>{r}</option>)}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="roiDesc">ROI: High to Low</option>
          <option value="roiAsc">ROI: Low to High</option>
          <option value="amountDesc">Amount: High to Low</option>
        </select>
      </Card>

      {loading && <p className="status-text">Loading deals...</p>}
      {error && <p className="status-text error">Something went wrong: {error}</p>}
      {!loading && !error && items.length === 0 && (
        <p className="status-text">No Deals Match Your Filters.</p>
      )}

      {!loading && !error && items.length > 0 && (
        <div className="deal-grid">
          {items.map((deal) => (
            <DealCard key={deal.id} deal={deal} />
          ))}
        </div>
      )}

      {!loading && total > 0 && (
        <div className="pagination">
          <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Prev</button>
          <span>Page {page} of {totalPages}</span>
          <button disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>Next</button>
        </div>
      )}
    </div>
  );
}
