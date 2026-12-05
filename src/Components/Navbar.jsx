
import { useState } from "react";
import logo from "../assets/logo.png"
import {
  Menu,
  X,
  ArrowRight,
  ChevronDown,
} from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const closeMenu = () => {
    setOpen(false);
    setActiveDropdown(null);
  };

  const toggleDropdown = (name) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  const services = [
    "IT Consulting & Digital Transformation",
    "Microsoft Dynamics 365 Implementation",
    "Cybersecurity Solutions",
    "CrowdStrike Endpoint Security & Implementation",
    "Phishing Simulation & Security Awareness Training",
    "Software Development & Web Applications",
    "Cloud Solutions & IT Infrastructure",
    "AI Solutions & Business Automation",
    "Corporate Training & Skill Development",
    "Online Assessment & AI Proctoring Solutions",
  ];

  const products = [
    { label: "WorkMate Shield", href: "#workmate-shield" },
    { label: "WorkMate IQ", href: "#workmate-iq" },
  ];

  const company = [
    { label: "About Us", href: "#about" },
    { label: "How We Work", href: "#process" },
    { label: "Industries", href: "#industries" },
    { label: "Our Partners", href: "#partners" },
    { label: "Careers", href: "#careers" },
  ];

  return (
    <header className="navbar">
      <div className="scroll-progress"></div>

      <div className="nav-container">
        {/* Logo */}
        <a href="#home" className="logo" onClick={closeMenu}>
          <img
            src={logo}
            alt="WorkMate Consultancy Services"
            className="navbar-logo"
          />
        </a>

        {/* Navigation */}
        <nav className={`nav-links ${open ? "active" : ""}`}>
          <ul className="menu">

            <li>
              <a href="#home" onClick={closeMenu}>
                Home
              </a>
            </li>

            {/* Services Dropdown */}
            <li className={`has-drop ${activeDropdown === "services" ? "dropdown-active" : ""}`}>
              <button
                onClick={() => toggleDropdown("services")}
                aria-expanded={activeDropdown === "services"}
                aria-haspopup="true"
              >
                Services
                <ChevronDown size={16} />
              </button>

              <div className="drop wide">
                {services.map((service, index) => (
                  <a
                    key={service}
                    href={`#service-${index + 1}`}
                    onClick={closeMenu}
                  >
                    {service}
                  </a>
                ))}

                <a
                  href="#services"
                  className="view-all"
                  onClick={closeMenu}
                >
                  View all services <ArrowRight size={15} />
                </a>
              </div>
            </li>

            {/* Products Dropdown */}
            <li className={`has-drop ${activeDropdown === "products" ? "dropdown-active" : ""}`}>
              <button
                onClick={() => toggleDropdown("products")}
                aria-expanded={activeDropdown === "products"}
                aria-haspopup="true"
              >
                Products
                <ChevronDown size={16} />
              </button>

              <div className="drop">
                {products.map((item) => (
                  <a key={item.label} href={item.href} onClick={closeMenu}>
                    {item.label}
                  </a>
                ))}
              </div>
            </li>

            {/* Company Dropdown */}
            <li className={`has-drop ${activeDropdown === "company" ? "dropdown-active" : ""}`}>
              <button
                onClick={() => toggleDropdown("company")}
                aria-expanded={activeDropdown === "company"}
                aria-haspopup="true"
              >
                Company
                <ChevronDown size={16} />
              </button>

              <div className="drop">
                {company.map((item) => (
                  <a key={item.label} href={item.href} onClick={closeMenu}>
                    {item.label}
                  </a>
                ))}
              </div>
            </li>

            <li>
              <a href="#contact" onClick={closeMenu}>
                Contact Us
              </a>
            </li>

            {/* Mobile CTA */}
            <li className="mobile-cta">
              <a href="#contact" className="nav-cta" onClick={closeMenu}>
                Let's Talk <ArrowRight size={16} />
              </a>
            </li>
          </ul>
        </nav>

        {/* Desktop CTA */}
        <a href="#contact" className="nav-cta desktop-cta">
          Let's Talk <ArrowRight size={16} />
        </a>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu"
          onClick={() => {
            setOpen(!open);
            setActiveDropdown(null);
          }}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
