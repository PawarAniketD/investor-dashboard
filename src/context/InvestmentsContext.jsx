import React, { createContext, useContext, useCallback } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const InvestmentsContext = createContext(null);

export function InvestmentsProvider({ children }) {
  const [interested, setInterested] = useLocalStorage("interestedDeals", []);

  const toggleInterest = useCallback(
    (id) => {
      setInterested((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      );
    },
    [setInterested]
  );

  return (
    <InvestmentsContext.Provider value={{ interested, toggleInterest }}>
      {children}
    </InvestmentsContext.Provider>
  );
}

// Any component can call this to read/update saved deals.
export function useInvestments() {
  return useContext(InvestmentsContext);
}
