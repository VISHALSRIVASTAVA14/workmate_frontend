import {
  ArrowUpRight,
  Check
} from "lucide-react";

import aboutImage from "../assets/about.avif";

const About = () => {
  const highlights = [
    "Technology consulting and enterprise implementation",
    "Cybersecurity, privacy and awareness programmes",
    "Proprietary products: WorkMate Shield and WorkMate IQ"
  ];

  return (
    <section className="about-section section-padding" id="about">

      <div className="about-background-frame">

        {/* PARALLAX BACKGROUND IMAGE */}
        <div
          className="about-background-image-holder"
          data-parallax="0.7"
          style={{
            backgroundImage: `url(${aboutImage})`
          }}
        />

        {/* DARK OVERLAY */}
        <div className="about-background-overlay"></div>

        {/* ABOUT CONTENT */}
        <div className="about-container">

          <div className="about-content">

            <span className="about-eyebrow">
              <span></span>
              ABOUT WORKMATE
            </span>

            <h2 className="about-heading">
              A technology partner
              <br />
              that puts
              <em> proficiency first.</em>
            </h2>

            <p className="about-description">
              WorkMate is a technology consulting and business
              solutions company helping organisations improve
              operations, security and digital capabilities —
              from strategy to secure, production-grade delivery.
            </p>

            <div className="about-highlights">
              {highlights.map((item, index) => (
                <div className="about-highlight" key={index}>
                  <span className="about-check">
                    <Check size={17} />
                  </span>
                  <p>{item}</p>
                </div>
              ))}
            </div>

            <a href="/about-us" className="about-button">
              More About Us
              <ArrowUpRight size={18} />
            </a>

          </div>

          <div className="about-image-info">
            <span className="about-info-line"></span>
            <div>
              <strong>Since 2016</strong>
              <span>Gurgaon, Haryana</span>
            </div>
          </div>

          <div className="about-bottom-note">
            <span>BUILT ON TRUST. POWERED BY TECHNOLOGY.</span>
            <span>01 — ABOUT WORKMATE</span>
          </div>

        </div>
      </div>

    </section>
  );
};

export default About;
