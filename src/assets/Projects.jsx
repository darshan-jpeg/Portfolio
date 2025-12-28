import './Projects.css';
import CardSwap, { Card } from './CardSwap.jsx';
import DecryptedText from './DecryptedText.jsx';
import ShinyText from './ShinyText.jsx';
import TextType from './TextType';

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-inner">

        <div className="projects-text">
          <h2 className="frost-heading">
            
<TextType 
  text={["Interfaces that breathe." , "Systems that scale."]}
  typingSpeed={75}
  pauseDuration={1500}
  showCursor={true}
  cursorCharacter="|"
/>
          </h2>

          <p className="projects-subtext black-shiny">
            <ShinyText
              text="Selected works demonstrating applied engineering and execution."
              speed={6}
            />
          </p>
        </div>

        <div className="projects-cards">
          <CardSwap width={480} height={330} delay={4500}>

            <Card>
              <h3>
                <a
                  href="https://github.com/meharinfathima/vsr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-item"
                  aria-label="GitHub"
                >
                  <i className="fab fa-github"></i>
                </a>
                Silent Speech Recognition
              </h3>
              <p>
                Final Year Project — AI-driven lip-reading system for audio-free communication.
              </p>
            </Card>

            <Card>
              <h3>
                <a
                  href="https://github.com/darshan-jpeg/barcelona"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-item"
                  aria-label="GitHub"
                >
                  <i className="fab fa-github"></i>
                </a>
                Barcelona Fan Website
              </h3>
              <p>
                MERN stack application for player statistics and news delivery with MongoDB-backed dynamic content management.
              </p>
            </Card>

            <Card>
              <h3>
                <a
                  href="https://github.com/darshan-jpeg/Trove"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-item"
                  aria-label="GitHub"
                >
                  <i className="fab fa-github"></i>
                </a>
                Trove
              </h3>
              <p>
                React Native vocabulary app generating AI-curated word recommendations through API-driven personalization.
              </p>
            </Card>

            <Card>
              <h3>
                <a
                  href="https://github.com/darshan-jpeg/pc_builder"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-item"
                  aria-label="GitHub"
                >
                  <i className="fab fa-github"></i>
                </a>
                PC Builder
              </h3>
              <p>
                Custom PC configuration platform with hardware compatibility checks and intelligent component recommendations.
              </p>
            </Card>

            <Card>
              <h3>
                <a
                  href="https://github.com/svhl/ecosync"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-item"
                  aria-label="GitHub"
                >
                  <i className="fab fa-github"></i>
                </a>
                EcoSync
              </h3>
              <p>
                Sustainability platform enabling industrial material reuse through SQL-backed resource matching and categorization.
              </p>
            </Card>

          </CardSwap>
        </div>

      </div>
    </section>
  );
}

export default Projects;
