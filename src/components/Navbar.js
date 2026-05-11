import React from "react";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <header className="navbar">

      <div className="logo">QA TestPro</div>

      <nav>
        <ul className="nav-links">

          <li><a href="/">Home</a></li>

          <li><a href="/">Services</a></li>

          <li><a href="/">Pricing</a></li>

          <li><a href="/">Contact</a></li>

        </ul>
      </nav>

    </header>
  );
}

export default Navbar;