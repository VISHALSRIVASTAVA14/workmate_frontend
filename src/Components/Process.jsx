import processImage from "../assets/process.webp";

const steps = [
  {
    number: "1",
    title: "Understand Your Requirements",
    text: "We listen first — goals, constraints, stakeholders and the problem behind the request.",
  },
  {
    number: "2",
    title: "Analyze Business Needs",
    text: "We study your processes and systems to find what matters most and what it will take.",
  },
  {
    number: "3",
    title: "Propose the Right Solution",
    text: "A clear proposal with scope, approach, timeline and estimate you can evaluate.",
  },
  {
    number: "4",
    title: "Implementation & Deployment",
    text: "Iterative delivery with working demos, testing and a controlled release.",
  },
  {
    number: "5",
    title: "Ongoing Support",
    text: "Monitoring, enhancements and responsive support after go-live.",
  },
];

const Process = () => {
  return (
    <section className="process-section section-padding" id="process">
      <div className="section-container">

        {/* SECTION HEADING */}
        <div className="process-header">
          <p className="section-label">
            OUR PROCESS
          </p>

          <h2 className="section-title">
            From first conversation
            <span>to long-term support.</span>
          </h2>
        </div>

        {/* PROCESS CONTENT */}
        <div className="process-grid">

          {/* LEFT IMAGE */}
          <div className="process-photo">
            <img
              src={processImage}
              alt="Team workspace with laptops and notes"
              loading="lazy"
            />

            <div className="process-image-overlay">
              <span>OUR APPROACH</span>
              <h3>
                Clear thinking.
                <br />
                Measurable delivery.
              </h3>
            </div>
          </div>

          {/* RIGHT TIMELINE */}
          <div className="process-steps">

            <div className="process-line">
              <div className="process-line-fill"></div>
            </div>

            {steps.map((step) => (
              <article
                className="process-step"
                key={step.number}
              >
                <div className="process-number">
                  {step.number}
                </div>

                <div className="process-step-content">
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </article>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
