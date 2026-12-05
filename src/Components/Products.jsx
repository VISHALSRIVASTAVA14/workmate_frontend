
import {
  Check,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

import shieldImage from "../assets/products/shield-hero.webp";
import iqImage from "../assets/products/iq-hero.webp";

const products = [
  {
    number: "01",
    title: "WorkMate Shield",
    image: shieldImage,
    imageAlt: "WorkMate Shield platform screenshot",
    description:
      "Data privacy, cybersecurity awareness and compliance management for DPOs, CISOs and compliance teams.",
    features: [
      "One place for privacy operations",
      "Evidence trails for audits and leadership",
      "Stronger employee security awareness",
      "Clear ownership across teams",
    ],
    exploreLink: "/products/workmate-shield",
    liveLink: "https://workmateshield.com/",
  },
  {
    number: "02",
    title: "WorkMate IQ",
    image: iqImage,
    imageAlt: "WorkMate IQ platform screenshot",
    description:
      "AI-powered hiring, interviews and online assessments for employers, recruitment teams and colleges.",
    features: [
      "Faster, more consistent screening",
      "Structured reports for every candidate",
      "Assessment integrity support",
      "Humans always make the final decision",
    ],
    exploreLink: "/products/workmate-iq",
    liveLink: "https://workmateiq.com/",
  },
];

const Products = () => {
  return (
    <section
      className="products-section section-padding"
      id="products"
    >
      <div className="section-container">

        {/* Section Heading */}
        <div className="section-heading">

          <p className="section-label">
            OUR PRODUCTS
          </p>

          <h2 className="section-title">
            Products built
            <span>by WorkMate.</span>
          </h2>

          <p className="products-intro">
            Purpose-built platforms for privacy and security
            awareness, and for AI-assisted hiring and assessments.
          </p>

        </div>

        {/* Products Grid */}
        <div className="products-grid">

          {products.map((product) => (

            <article
              className="product-card"
              key={product.number}
            >

              {/* Product Image */}
              <div className="product-image">
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  loading="lazy"
                />
              </div>

              {/* Product Content */}
              <div className="product-content">

                <h3>{product.title}</h3>

                <p className="product-description">
                  {product.description}
                </p>

                {/* Features */}
                <ul className="product-features">

                  {product.features.map((feature, index) => (
                    <li key={index}>
                      <Check size={17} />
                      <span>{feature}</span>
                    </li>
                  ))}

                </ul>

                {/* Product Links */}
                <div className="product-links">

                  <a
                    href={product.exploreLink}
                    className="product-explore"
                  >
                    Explore {product.title}
                    <ArrowRight size={17} />
                  </a>

                  <a
                    href={product.liveLink}
                    className="product-live"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit live site
                    <ExternalLink size={15} />
                  </a>

                </div>

              </div>

            </article>

          ))}

        </div>

      </div>
    </section>
  );
};

export default Products;
