import React from "react";
import "../styles/Services.css";

function Services() {
  return (
    <section className="services">

      <h2>Our Services</h2>

      <div className="service-cards">

        <div className="card">
          <h3>Manual Testing</h3>
          <p>Complete functional testing.</p>
        </div>

        <div className="card">
          <h3>Automation Testing</h3>
          <p>Selenium and Cypress testing.</p>
        </div>

        <div className="card">
          <h3>API Testing</h3>
          <p>REST API validation services.</p>
        </div>

      </div>

    </section>
  );
}

export default Services;