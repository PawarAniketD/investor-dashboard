import React from "react";
import Card from "./Card";

export default function StatCard({ label, value }) {
  return (
    <Card className="stat-card">
      <p className="stat-label">{label}</p>
      <p className="stat-value">{value}</p>
    </Card>
  );
}
