
import {
  ArrowUpRight,
  Check,
  ShieldCheck,
  Mail,
  Phone,
} from "lucide-react";

import img from "../assets/contact.avif";

const Contact = () => {

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! We will get back to you soon.");
    e.target.reset();
  };

  return (
    <section className="contact-section section-padding" id="contact">

      <div className="contact-container">

        <div className="contact-grid">

          {/* LEFT SIDE */}
          <div className="contact-info">

            <p className="section-label">
              CONTACT
            </p>

            <h2 className="contact-title">
              Let's discuss your
              <span> project.</span>
            </h2>

            <p className="contact-text">
              Tell us about your goals. A WorkMate expert
              will respond with clear next steps.
            </p>

            <div className="contact-image">
              <img
                src={img}
                alt="Bright modern office corridor"
                loading="lazy"
              />
            </div>

            <ul className="contact-benefits">
              <li>
                <Check size={19} />
                Response from a real consultant, not a bot
              </li>

              <li>
                <Check size={19} />
                Confidential by default
              </li>

              <li>
                <Check size={19} />
                No obligation discovery conversation
              </li>
            </ul>

            {/* UPDATED CONTACT DETAILS */}
            <div className="contact-details">

              <div className="contact-email">
                <span>EMAIL</span>

                <a href="mailto:support@wcspl.net">
                  Support: support@wcspl.net
                </a>

                <a href="mailto:info@wcspl.net">
                  <Mail size={14} />
                  info@wcspl.net
                </a>
              </div>

              <div className="contact-phone">
                <span>PHONE</span>

                <a href="tel:+918527381783">
                  <Phone size={14} />
                  +91 85273 81783
                </a>
              </div>

            </div>

          </div>

          {/* RIGHT SIDE FORM */}
          <div className="contact-form-wrapper">

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >

              <div className="form-head">
                <h3>Tell us about your requirement</h3>

                <p>
                  Share a few details and our experts will
                  get back to you.
                </p>
              </div>

              <div className="form-row">

                <div className="form-group">
                  <label htmlFor="contact-name">
                    Full name <span>*</span>
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-company">
                    Company name <span>*</span>
                  </label>

                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    placeholder="Your company"
                    autoComplete="organization"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">
                    Business email <span>*</span>
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@company.com"
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-phone">
                    Phone number <span>*</span>
                  </label>

                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    autoComplete="tel"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-service">
                    Service required <span>*</span>
                  </label>

                  <select
                    id="contact-service"
                    name="service"
                    required
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select a service...
                    </option>

                    <optgroup label="Services">
                      <option>IT Consulting & Digital Transformation</option>
                      <option>Microsoft Dynamics 365 Implementation</option>
                      <option>Cybersecurity Solutions</option>
                      <option>CrowdStrike Endpoint Security & Implementation</option>
                      <option>Phishing Simulation & Security Awareness Training</option>
                      <option>Software Development & Web Applications</option>
                      <option>Cloud Solutions & IT Infrastructure</option>
                      <option>AI Solutions & Business Automation</option>
                      <option>Corporate Training & Skill Development</option>
                      <option>Online Assessment & AI Proctoring Solutions</option>
                    </optgroup>

                    <optgroup label="Products">
                      <option>WorkMate Shield</option>
                      <option>WorkMate IQ</option>
                    </optgroup>

                    <option>Other / Not sure yet</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-budget">
                    Budget (optional)
                  </label>

                  <select
                    id="contact-budget"
                    name="budget"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select a range...
                    </option>

                    <option>To be discussed</option>
                    <option>Under ₹5 Lakh</option>
                    <option>₹5 – 15 Lakh</option>
                    <option>₹15 – 50 Lakh</option>
                    <option>₹50 Lakh +</option>
                  </select>
                </div>

                <div className="form-group form-full">
                  <label htmlFor="contact-message">
                    Project description <span>*</span>
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    maxLength={3000}
                    placeholder="What are you trying to achieve? Include timelines or tools if you know them."
                    required
                  />
                </div>

                <div className="form-group form-full">
                  <label className="contact-consent">
                    <input
                      type="checkbox"
                      name="consent"
                      required
                    />

                    <span>
                      I agree that WorkMate may store my details
                      to respond to this enquiry, as described
                      in the{" "}
                      <a
                        href="/privacy-policy"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Privacy Policy
                      </a>.
                    </span>
                  </label>
                </div>

              </div>

              <div className="contact-form-footer">

                <button
                  type="submit"
                  className="contact-button magnetic"
                >
                  <span>Submit enquiry</span>
                  <ArrowUpRight size={20} />
                </button>

                <span className="contact-secure">
                  <ShieldCheck size={17} />
                  Your details are kept confidential
                </span>

              </div>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Contact;
