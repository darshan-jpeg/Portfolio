import "./AboutMe.css";
import DecryptedText from "./DecryptedText.jsx";
import ShinyText from "./ShinyText.jsx";
import TechStackFlow from "./TechStackFlow.jsx";

function AboutMe() {
  return (
    <section className="aboutme-section" id="about-me">
      <div className="aboutme-content">

        <h2>
          <DecryptedText
            text="About Me"
            speed={250}
            revealDirection="left to right"
            animateOn="view"
          />
        </h2>

        <div className="aboutmep">
          <p>
            <ShinyText
              speed={6}
              text="Results-driven Computer Science student with strong hands-on experience in MERN stack full-stack development and
foundational exposure to AI/ML concepts. Skilled in building scalable web applications, applying structured problem-
solving, and maintaining attention to detail. Demonstrates effective communication and collaboration in agile team
environments, with experience managing complete project lifecycles from concept to deployment."
            />
          </p>
        </div>

        {/* Horizontal flowing tech stack */}
        <TechStackFlow />

      </div>
    </section>
  );
}

export default AboutMe;
