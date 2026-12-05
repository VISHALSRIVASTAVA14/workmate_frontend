
import {
  Compass,
  Workflow,
  ShieldCheck,
  Fingerprint,
  MailWarning,
  Code2,
  Cloud,
  BrainCircuit,
  GraduationCap,
  ScanFace,
  Check,
  ArrowRight,
} from "lucide-react";

import consultingImage from "../assets/services/consulting.jpg";
import dynamicsImage from "../assets/services/dynamics.webp";
import cyberImage from "../assets/services/cyber.webp";
import endpointImage from "../assets/services/endpoints.webp";
import phishingImage from "../assets/services/phishing.webp";
import softwareImage from "../assets/services/software.webp";
import cloudImage from "../assets/services/cloud.webp";
import aiImage from "../assets/services/ai.webp";
import trainingImage from "../assets/services/training.webp";
import assessmentImage from "../assets/services/assessment.webp";

const services = [
  {
    number: "01",
    title: "IT Consulting & Digital Transformation",
    description:
      "Strategy, architecture and roadmaps that modernise how your organisation operates and competes.",
    image: consultingImage,
    icon: Compass,
    highlights: [
      "Clear technology roadmap aligned to business goals",
      "Lower operational friction and rework",
    ],
    link: "/services/it-consulting-digital-transformation",
  },
  {
    number: "02",
    title: "Microsoft Dynamics 365 Implementation",
    description:
      "Implementation, customisation and integration of Dynamics 365 for sales, finance, operations and customer service.",
    image: dynamicsImage,
    icon: Workflow,
    highlights: [
      "Single view of customers and operations",
      "Faster quote-to-cash and service cycles",
    ],
    link: "/services/microsoft-dynamics-365-implementation",
  },
  {
    number: "03",
    title: "Cybersecurity Solutions",
    description:
      "Security assessments, VAPT, hardening and advisory to reduce risk across applications, networks and people.",
    image: cyberImage,
    icon: ShieldCheck,
    highlights: [
      "Visibility into real exploitable risk",
      "Prioritised, actionable remediation",
    ],
    link: "/services/cybersecurity-solutions",
  },
  {
    number: "04",
    title: "CrowdStrike Endpoint Security & Implementation",
    description:
      "Planning, deployment and tuning of CrowdStrike Falcon endpoint protection across your devices and servers.",
    image: endpointImage,
    icon: Fingerprint,
    highlights: [
      "Modern endpoint detection and response",
      "Phased rollout with minimal user impact",
    ],
    link: "/services/crowdstrike-endpoint-security",
  },
  {
    number: "05",
    title: "Phishing Simulation & Security Awareness Training",
    description:
      "Realistic phishing campaigns and awareness programmes that turn employees into your first line of defence.",
    image: phishingImage,
    icon: MailWarning,
    highlights: [
      "Measure real employee susceptibility",
      "Build lasting safe-behaviour habits",
    ],
    link: "/services/phishing-simulation-security-awareness",
  },
  {
    number: "06",
    title: "Software Development & Web Applications",
    description:
      "Custom enterprise software, SaaS platforms, portals and web applications engineered for scale and maintainability.",
    image: softwareImage,
    icon: Code2,
    highlights: [
      "Software fitted to your process",
      "Clean, maintainable architecture",
    ],
    link: "/services/software-development-web-applications",
  },
  {
    number: "07",
    title: "Cloud Solutions & IT Infrastructure",
    description:
      "Cloud migration, DevOps, monitoring and infrastructure that is secure, resilient and cost-aware.",
    image: cloudImage,
    icon: Cloud,
    highlights: [
      "Reliable, scalable infrastructure",
      "Automated deployments (CI/CD)",
    ],
    link: "/services/cloud-solutions-it-infrastructure",
  },
  {
    number: "08",
    title: "AI Solutions & Business Automation",
    description:
      "AI agents, chatbots and workflow automation that remove repetitive work and speed up decisions.",
    image: aiImage,
    icon: BrainCircuit,
    highlights: [
      "Less manual, repetitive effort",
      "Faster document and workflow handling",
    ],
    link: "/services/ai-solutions-business-automation",
  },
  {
    number: "09",
    title: "Corporate Training & Skill Development",
    description:
      "Practical training programmes in technology, cybersecurity and professional skills for teams and institutions.",
    image: trainingImage,
    icon: GraduationCap,
    highlights: [
      "Upskill teams on tools you actually use",
      "Hands-on, outcome-oriented sessions",
    ],
    link: "/services/corporate-training-skill-development",
  },
  {
    number: "10",
    title: "Online Assessment & AI Proctoring Solutions",
    description:
      "Secure online assessments, adaptive AI interviews and proctoring through our WorkMate IQ platform.",
    image: assessmentImage,
    icon: ScanFace,
    highlights: [
      "Assess candidates and students at scale",
      "Supported proctoring capabilities",
    ],
    link: "/services/online-assessment-ai-proctoring",
  },
];

const Services = () => {
  return (
    <section className="services-section section-padding" id="services">
      <div className="section-container">

        {/* Section Heading */}
        <div className="services-intro">
          <div>

            <h2 className="section-title">
              Solutions across
              <span> the technology lifecycle.</span>
            </h2>
          </div>

          <p className="services-intro-text">
            Ten focused capabilities, each backed by a dedicated team
            and a clear delivery approach.
          </p>
        </div>

        {/* Services Cards */}
        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article className="service-card" key={service.number}>

                {/* Image */}
                <div className="service-image">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                  />


                  <div className="service-icon">
                    <Icon size={23} strokeWidth={1.8} />
                  </div>
                </div>

                {/* Card Content */}
                <div className="service-content">
                  <h3>{service.title}</h3>

                  <p className="service-description">
                    {service.description}
                  </p>

                  {/* Highlights */}
                  <ul className="service-highlights">
                    {service.highlights.map((item, index) => (
                      <li key={index}>
                        <Check size={15} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Card Footer */}
                  <div className="service-footer">
                    <a href={service.link} className="service-details">
                      Details
                      <ArrowRight size={16} />
                    </a>

                    <a
                      href={`mailto:info@workmate.co.in?subject=${encodeURIComponent(
                        `Enquiry about ${service.title}`
                      )}`}
                      className="service-quote"
                    >
                      Get a Quote
                    </a>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Bottom CTA Card */}
          <div className="service-cta-card">
            <p className="section-label">LET'S WORK TOGETHER</p>

            <h3>Not sure which service fits?</h3>

            <p>
              Tell us what you're trying to achieve.
              We'll recommend the right starting point.
            </p>

            <a href="#contact" className="service-cta-button">
              Talk to Our Experts
              <ArrowRight size={17} />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Services;
