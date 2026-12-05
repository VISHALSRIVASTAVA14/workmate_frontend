
const technologyGroups = [
  {
    title: "Frontend",
    technologies: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS"],
  },
  {
    title: "Backend",
    technologies: ["Node.js", "Express", ".NET", "Python", "Java", "Scala"],
  },
  {
    title: "Mobile",
    technologies: ["React Native", "Android", "iOS"],
  },
  {
    title: "Data",
    technologies: ["MongoDB", "PostgreSQL", "Data Engineering", "Power BI"],
  },
  {
    title: "Cloud & DevOps",
    technologies: ["AWS", "Azure", "Docker", "Kubernetes", "CI/CD"],
  },
  {
    title: "AI",
    technologies: ["AI / ML", "LLMs", "Chatbots", "Automation"],
  },
];

const Technologies = () => {
  return (
    <section className="technologies-section section-padding" id="technologies">
      <div className="section-container">

        {/* SECTION HEADER */}
        <div className="technologies-header">

          <p className="section-label">
            TECHNOLOGY CAPABILITIES
          </p>

          <h2 className="section-title">
            Modern tools, chosen
            <span>for the job.</span>
          </h2>

        </div>

        {/* TECHNOLOGY CARDS */}
        <div className="technologies-grid">

          {technologyGroups.map((group, index) => (
            <div
              className="technology-card"
              key={group.title}
              style={{ "--delay": `${(index % 3) * 0.1}s` }}
            >

              <h3>{group.title}</h3>

              <div className="technology-chips">
                {group.technologies.map((technology) => (
                  <span className="technology-chip" key={technology}>
                    {technology}
                  </span>
                ))}
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Technologies;
