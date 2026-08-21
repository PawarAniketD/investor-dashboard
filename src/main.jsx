import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { InvestmentsProvider } from "./context/InvestmentsContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <InvestmentsProvider>
        <App />
      </InvestmentsProvider>
    </BrowserRouter>
  </React.StrictMode>
);
