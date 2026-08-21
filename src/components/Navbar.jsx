import React from "react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Overview", end: true },
  { to: "/explore", label: "Explore Deals" },
  { to: "/recommended", label: "Recommended" },
  { to: "/my-investments", label: "My Investments" },
  { to: "/corporate", label: "Corporate View" },
];

export default function Navbar() {
  return (
    <nav className="navbar">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.end}
          className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  );
}
