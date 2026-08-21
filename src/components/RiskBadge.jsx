import React from "react";

export default function RiskBadge({ risk }) {
  return <span className={`risk-badge risk-${risk.toLowerCase()}`}>{risk} risk</span>;
}
