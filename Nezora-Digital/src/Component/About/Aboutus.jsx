import React from "react";
import "./Aboutus.css";
import dnaImage from "../../assets/our-dna.jpg";

function Aboutus({ innerRef }) {
  return (
    <section ref={innerRef} className="about-section">
      <div className="about-container">

        {/* LEFT : IMAGE */}
        <div className="about-image">
          <img src={dnaImage} alt="Our DNA" />
        </div>

        {/* RIGHT : CONTENT (UNCHANGED) */}
        <div className="about-content">
          <h1>About Us</h1>

          <p>
            <strong>DigiNex Media</strong> is a full-service digital marketing
            agency focused on helping brands grow and succeed in the digital
            space. We work closely with businesses to build strong online
            presence through strategic planning, creative execution, and
            performance-driven marketing solutions.
          </p>

          <br />

          <p>
            From social media and influencer marketing to performance ads,
            branding, web design, SEO, and lead generation, we provide end-to-end
            digital services under one roof. By combining creativity with data
            and insights, we help brands connect, perform, and grow with
            confidence.
          </p>
        </div>

      </div>

      {/* ================= MISSION VISION COMMITMENT ================= */}
<section className="mvc-section">
  <h2 className="mvc-heading">Our Purpose</h2>

  <div className="mvc-cards">

    <div className="mvc-card">
      {/* <div className="mvc-icon">🧭</div> */}
      <h3>Our Mission</h3>
      <p>
        To empower brands with clear digital strategies, creative execution,
        and measurable results that drive consistent growth.
      </p>
    </div>

    <div className="mvc-card">
      {/* <div className="mvc-icon">👁️</div> */}
      <h3>Our Vision</h3>
      <p>
        To become a trusted digital growth partner for businesses by building
        brands that connect, perform, and lead in the digital era.
      </p>
    </div>

    <div className="mvc-card">
      {/* <div className="mvc-icon">🤝</div> */}
      <h3>Our Commitment</h3>
      <p>
        We commit to transparency, long-term partnerships, and strategies that
        deliver real value — not shortcuts.
      </p>
    </div>

  </div>
</section>

    </section>
  );
}

export default Aboutus;
