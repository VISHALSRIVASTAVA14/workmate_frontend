
import {
  Code2,
  Globe,
  ShieldCheck,
  Search,
  FileCheck,
  GraduationCap,
  LockKeyhole,
  Cloud,
  BrainCircuit,
  Workflow,
  Monitor,
  BriefcaseBusiness,
  Database,
  ArrowUpRight,
} from "lucide-react";

const Marquee = () => {
  const items = [
    { title: "App Development", icon: Code2 },
    { title: "Web Development", icon: Globe },
    { title: "ISO 27001 & 27701", icon: ShieldCheck },
    { title: "VAPT", icon: Search },
    { title: "DPDP Act Compliance", icon: FileCheck },
    { title: "Phishing Training", icon: GraduationCap },
    { title: "Cybersecurity", icon: LockKeyhole },
    { title: "Cloud & DevOps", icon: Cloud },
    { title: "AI Automation", icon: BrainCircuit },
    { title: "Dynamics 365", icon: Workflow },
    { title: "Endpoint Security", icon: Monitor },
    { title: "IT Consulting", icon: BriefcaseBusiness },
    { title: "Data & Analytics", icon: Database },
  ];

  return (
    <section className="expertise-section" id="expertise">
      <div className="expertise-container">

        <div className="expertise-header">
          <div>
            <span className="expertise-eyebrow">
              <span className="expertise-dot"></span>
              WHAT WE DO
            </span>

            <h2>
              Technology expertise.
              <span> Business impact.</span>
            </h2>

            <p>
              We bring technology, security and innovation together
              to help businesses build, transform and grow.
            </p>
          </div>

          <div className="expertise-side-text">
            <span>OUR CAPABILITIES</span>
            <strong>13</strong>
            <span>AREAS OF EXPERTISE</span>
          </div>
        </div>

        <div className="expertise-grid">
          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <div className="expertise-card" key={item.title}>
                <div className="expertise-card-top">
                  <span className="expertise-card-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="expertise-icon">
                    <Icon size={23} strokeWidth={1.7} />
                  </span>
                </div>

                <div className="expertise-card-bottom">
                  <h3>{item.title}</h3>

                  <span className="expertise-arrow">
                    <ArrowUpRight size={19} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="expertise-footer">
          <span>ONE PARTNER. MULTIPLE POSSIBILITIES.</span>
          <span>WORKMATE TECHNOLOGY</span>
        </div>

      </div>
    </section>
  );
};

export default Marquee;
