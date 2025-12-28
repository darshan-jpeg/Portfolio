import "./Experience.css";
import ShinyText from "./ShinyText.jsx";

/* ✅ Logo imports (local assets) */
import OrionLogo from "../assets/logos/orion.png";
import NicoletteLogo from "../assets/logos/nicolette.png";
import DecryptedText from "./DecryptedText.jsx";

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-inner">

        <h2 className="experience-heading">
          <DecryptedText text="Experience" animateOn="view" revealDirection="left to right" speed={200}/>
        </h2>

        <div className="experience-list">

          {/* ================= ORION ================= */}
          <div className="experience-card">
            <div className="experience-logo">
              <img src={OrionLogo} alt="Orion Innovation" />
            </div>

            <div className="experience-content">
              <h3 className="experience-title">
                Software Engineering Intern
              </h3>

              <span className="experience-company">
                Orion Innovation
              </span>

              <p className="experience-desc">
                <ShinyText
                  speed={6}
                  text="Worked on frontend-focused development tasks with an emphasis on clean UI, maintainable components, and production-ready code. Collaborated within a structured engineering environment and followed professional development workflows."
                />
              </p>
            </div>
          </div>

          {/* ================= NICOLETTE ================= */}
          <div className="experience-card">
            <div className="experience-logo">
              <img src={NicoletteLogo} alt="Nicolette IT Services" />
            </div>

            <div className="experience-content">
              <h3 className="experience-title">
                Web Developer
              </h3>

              <span className="experience-company">
                Nicolette IT Services (US)
              </span>

              <p className="experience-desc">
                <ShinyText
                  speed={6}
                  text="Reworked and modernized the company website using React, improving UI clarity, responsiveness, and overall usability. Focused on user flow, visual consistency, and cross-device experience."
                />
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Experience;
