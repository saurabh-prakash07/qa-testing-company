import React from "react";
import "../styles/Pricing.css";

function Pricing() {
  return (
    <section className="pricing">

      <h2>Pricing Plans</h2>

      <div className="pricing-cards">

        <div className="price-card">
          <h3>Basic</h3>
          <h1>$199</h1>
        </div>

        <div className="price-card">
          <h3>Professional</h3>
          <h1>$499</h1>
        </div>

        <div className="price-card">
          <h3>Enterprise</h3>
          <h1>$999</h1>
        </div>

      </div>

    </section>
  );
}

export default Pricing;