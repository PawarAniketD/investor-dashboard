import { useState, useEffect } from "react";
import { dealService } from "../services/dealService";

export function useDeals({ filters, sort, page }) {
  const [state, setState] = useState({ items: [], total: 0, loading: true, error: null });

  useEffect(() => {
    let cancelled = false;
    setState((s) => ({ ...s, loading: true, error: null }));

    dealService
      .getDeals({ filters, sort, page })
      .then(({ items, total }) => {
        if (!cancelled) setState({ items, total, loading: false, error: null });
      })
      .catch((err) => {
        if (!cancelled) setState({ items: [], total: 0, loading: false, error: err.message });
      });

       return () => {
      cancelled = true;
    };
  }, [filters, sort, page]);

  return state;
}
