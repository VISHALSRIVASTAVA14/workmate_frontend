import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Earth,
} from "lucide-react";

import peopleImage from "../assets/people.jpg";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-noise"></div>

      <div className="hero-container">
        <div className="hero-content">

          <div className="hero-eyebrow hero-animate">
            <span className="eyebrow-dot"></span>

            <span className="eyebrow">
              Technology &amp; business consulting
            </span>
          </div>

          <h1 className="hero-title">
            <span className="hero-title-line hero-word">
              Empowering
            </span>

            <span className="hero-title-line hero-word">
              businesses
            </span>

            <span className="hero-title-line hero-word">
              through
            </span>

            <em className="hero-title-highlight">
              <span className="hero-word">
                technology
              </span>

              <span className="hero-word">
                &
              </span>

              <span className="hero-word">
                innovation.
              </span>
            </em>
          </h1>

          <p className="hero-description hero-animate">
            Your trusted partner for IT solutions,
            cybersecurity, digital transformation and
            business consulting.
          </p>

          <div className="hero-cta hero-animate">

            <a
              href="#services"
              className="hero-button btn-red magnetic"
            >
              <span>
                Explore Our Services
              </span>

              <ArrowRight size={18} />
            </a>

            <a
              href="#contact"
              className="hero-button btn-ghost magnetic"
            >
              Talk to Our Experts
            </a>

          </div>

          <div className="hero-trust hero-animate">

            <span>
              <ShieldCheck size={18} />
              Security-first delivery
            </span>

            <span>
              <Zap size={18} />
              Demo-led projects
            </span>

            <span>
              <Earth size={18} />
              Enterprise-ready
            </span>

          </div>
        </div>

        <div className="hero-visual">

          <div className="hero-red-shape"></div>

          <div className="hero-circle">
            <span>
              WORKMATE
            </span>

            <span>
              TECHNOLOGY • INNOVATION •
            </span>
          </div>

          <div className="hero-image-wrapper">

            

            <img
              src={peopleImage}
              alt="WorkMate technology and business consulting team"
              className="hero-image gsap-image"
            />

          </div>

        </div>
      </div>

      <a
        href="#about"
        className="scroll-indicator"
      >
        <span>
          SCROLL TO EXPLORE
        </span>

        <ArrowRight size={18} />
      </a>

    </section>
  );
};

export default Hero;