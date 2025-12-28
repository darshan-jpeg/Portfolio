import './About.css';
import ShinyText from  './ShinyText.jsx';
import TextType from './TextType.jsx';

function About() {

    return (
        <section className = "about-section" id = "home" >
            <div className="about-content">
                <h2><><TextType 
  text={["Built with Intent." , "Designed to feel right."]}
  typingSpeed={75}
  pauseDuration={1500}
  showCursor={true}
  cursorCharacter="|"
/></></h2>
                    <p>
                    <ShinyText text="I build clean web experiences and occasionally teach machines to understand humans." />
                    <ShinyText text="Welcome to my portfolio! Let's connect." />
                    </p>

            </div>
        </section>
    );
}

export default About;