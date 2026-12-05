
import {
  Users,
  SlidersHorizontal,
  Building2,
  Coins,
  LifeBuoy,
  Handshake,
} from "lucide-react";

const reasons = [
  {
    number: "01",
    icon: Users,
    title: "Experienced technical team",
    text: "Engineers and consultants with hands-on delivery experience across enterprise projects.",
  },
  {
    number: "02",
    icon: SlidersHorizontal,
    title: "Customised business solutions",
    text: "Solutions shaped around your processes, not forced into a template.",
  },
  {
    number: "03",
    icon: Building2,
    title: "Enterprise-focused services",
    text: "Security, governance and scalability considered from day one.",
  },
  {
    number: "04",
    icon: Coins,
    title: "Cost-effective implementation",
    text: "Right-sized scope and transparent estimates that respect your budget.",
  },
  {
    number: "05",
    icon: LifeBuoy,
    title: "End-to-end support",
    text: "From first workshop to production support, with one accountable team.",
  },
  {
    number: "06",
    icon: Handshake,
    title: "Customer-centric approach",
    text: "Clear communication, regular demos and a partnership mindset.",
  },
];

const WhyWorkmate = () => {
  return (
    <section className="why-section section-padding" id="why-workmate">
      <div className="section-container">

        <div className="why-header">
          <span className="section-label">
            WHY CHOOSE WORKMATE
          </span>

          <h2 className="section-title">
            Enterprise rigour.
            <span>Partner-level attention.</span>
          </h2>
        </div>

        <div className="why-grid">
          {reasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <article className="why-card" key={reason.number}>

                <div className="why-card-top">
                  <div className="why-icon">
                    <Icon size={30} strokeWidth={1.8} />
                  </div>

                  <span className="why-number">
                    {reason.number}
                  </span>
                </div>

                <h3>{reason.title}</h3>

                <p>{reason.text}</p>

              </article>
            );
          })}
        </div>


      </div>
    </section>
  );
};

export default WhyWorkmate;
