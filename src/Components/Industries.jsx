
import bfsiImage from "../assets/industries/bfsi.webp";
import healthImage from "../assets/industries/health.webp";
import educationImage from "../assets/industries/education.webp";
import manufacturingImage from "../assets/industries/manufacturing.webp";
import itImage from "../assets/industries/it.webp";
import retailImage from "../assets/industries/retail.webp";
import governmentImage from "../assets/industries/government.webp";

const industries = [
  {
    title: "Banking & Financial Services",
    description:
      "Secure platforms, data privacy and compliance-ready operations for BFSI.",
    image: bfsiImage,
  },
  {
    title: "Healthcare",
    description:
      "Patient-data protection, workflow digitisation and system integration.",
    image: healthImage,
  },
  {
    title: "Education",
    description:
      "Online assessments, proctoring, portals and awareness programmes.",
    image: educationImage,
  },
  {
    title: "Manufacturing",
    description:
      "ERP/CRM integration, field-force tools and inventory visibility.",
    image: manufacturingImage,
  },
  {
    title: "IT & Technology",
    description:
      "Product engineering, DevOps and security for software businesses.",
    image: itImage,
  },
  {
    title: "Retail & E-commerce",
    description:
      "Commerce platforms, analytics and customer-experience systems.",
    image: retailImage,
  },
  {
    title: "Government & Enterprises",
    description:
      "Secure, scalable digital systems and IT governance.",
    image: governmentImage,
  },
];

const Industries = () => {
  return (
    <section className="industries-section section-padding" id="industries">
      <div className="section-container">

        {/* SECTION HEADING */}
        <div className="industries-header">
          <p className="section-label">
            INDUSTRIES WE SERVE
          </p>

          <h2 className="section-title">
            Domain understanding
            <span>that speeds up delivery.</span>
          </h2>
        </div>

        {/* INDUSTRY CARDS */}
        <div className="industries-grid">

          {industries.map((industry, index) => (
            <article className="industry-card" key={industry.title}>

              <div className="industry-image">
                <img
                  src={industry.image}
                  alt={industry.title}
                  loading="lazy"
                />

              </div>

              <div className="industry-content">
                <h3>{industry.title}</h3>
                <p>{industry.description}</p>
              </div>

            </article>
          ))}

          {/* CTA CARD */}
          <div className="industry-card industry-cta">
            <div>
              <span className="cta-label">LET'S WORK TOGETHER</span>

              <h3>Your industry not listed?</h3>

              <p>
                We work with startups and SMEs too.
              </p>

              <a href="/industries" className="industry-cta-button">
                All industries <span>↗</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Industries;
