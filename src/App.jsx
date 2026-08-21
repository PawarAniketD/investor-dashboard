import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Overview from "./pages/Overview";
import DealExplorer from "./pages/DealExplorer";
import DealDetails from "./pages/DealDetails";
import Recommendations from "./pages/Recommendations";
import MyInvestments from "./pages/MyInvestments";
import Corporate from "./pages/Corporate";

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Investor Dashboard</h1>
        <p>A simple demo</p>
      </header>

      <Navbar />

      <main className="main">
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/explore" element={<DealExplorer />} />
          <Route path="/deal/:id" element={<DealDetails />} />
          <Route path="/recommended" element={<Recommendations />} />
          <Route path="/my-investments" element={<MyInvestments />} />
          <Route path="/corporate" element={<Corporate />} />
        </Routes>
      </main>
    </div>
  );
}
