
import logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Footer CTA */}
        <div className="footer-cta">
          <h3>
            Let’s build what’s next, <em>together.</em>
          </h3>

          <a href="#contact" className="btn btn-white">
            Start a conversation
            <span className="footer-arrow">↗</span>
          </a>
        </div>

        {/* Footer Columns */}
        <div className="footer-cols">

          {/* Brand / About */}
          <div className="footer-about">
            <a href="#home" className="footer-brand">
              <img
                src={logo}
                alt="WorkMate Consultancy Services"
              />
            </a>

            <p>
              Technology consulting, cybersecurity, enterprise
              solutions and AI-powered products for growing
              organisations. Proficiency first, innovation follows...
            </p>

            {/* Social Media */}
            <div className="footer-social">

              <a
                href="https://www.linkedin.com/"
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                in
              </a>

              <a
                href="https://x.com/"
                aria-label="X"
                target="_blank"
                rel="noopener noreferrer"
              >
                𝕏
              </a>

              <a
                href="https://facebook.com/"
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
              >
                f
              </a>

              <a
                href="https://instagram.com/"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                ◎
              </a>

            </div>
          </div>

          {/* Services */}
          <div className="footer-column">
            <h4>Services</h4>

            <ul>
              <li><a href="#services">IT Consulting</a></li>

              <li>
                <a href="#services">
                  Microsoft Dynamics 365 Implementation
                </a>
              </li>

              <li>
                <a href="#services">
                  Cybersecurity Solutions
                </a>
              </li>

              <li>
                <a href="#services">
                  CrowdStrike Endpoint Security
                </a>
              </li>

              <li>
                <a href="#services">
                  Phishing Simulation
                </a>
              </li>

              <li>
                <a href="#services">
                  Software Development
                </a>
              </li>

              <li>
                <a href="#services">
                  Cloud Solutions
                </a>
              </li>

              <li>
                <a href="#services">
                  All Services →
                </a>
              </li>
            </ul>
          </div>

          {/* Company and Products */}
          <div className="footer-column">
            <h4>Company</h4>

            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#process">How We Work</a></li>
              <li><a href="#industries">Industries</a></li>
              <li><a href="#partners">Our Partners</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>

            <h4 className="footer-subheading">
              Products
            </h4>

            <ul>
              <li>
                <a href="#workmate-shield">
                  WorkMate Shield
                </a>
              </li>

              <li>
                <a href="#workmate-iq">
                  WorkMate IQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="footer-column footer-contact">
            <h4>Get in touch</h4>

            <ul>
              <li>
                <span className="footer-contact-icon">✉</span>

                <span className="footer-contact-text">
                  <a href="mailto:info@wcspl.net">
                    info@wcspl.net
                  </a>

                  <a href="mailto:support@wcspl.net">
                    support@wcspl.net
                  </a>
                </span>
              </li>

              <li>
                <span className="footer-contact-icon">☎</span>

                <a href="tel:+918527381783">
                  +91 85273 81783
                </a>
              </li>

              <li>
                <span className="footer-contact-icon">⌖</span>

                <span>
                  Gurgaon, Haryana, India
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">

          <span>
            © {new Date().getFullYear()} WorkMate Consultancy
            Services Pvt. Ltd. All rights reserved. Est. 2016.
          </span>

          <div className="footer-legal">
            <a href="/privacy-policy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/cookie-policy">Cookies</a>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
