import { useState } from "react";
import Navbar from "./assets/NavBar.jsx";
import About from "./assets/About.jsx";
import AboutMe from "./assets/AboutMe.jsx";
import Footer from "./assets/Footer.jsx";
import ColorBends from "./assets/ColorBends.jsx";
import Projects from "./assets/Projects.jsx";
import Experience from "./assets/Experience.jsx";




function App() {
  const [showLanding, setShowLanding] = useState(true);

  return (
    <>
    
      <ColorBends
        colors={["#ff5c7a", "#8a5cff", "#00ffd1"]}
        rotation={30}
        speed={1}
        scale={1.2}
        frequency={1.4}
        warpStrength={1.2}
        mouseInfluence={0.8}
        parallax={0.6}
        noise={0.08}
        transparent
      />

      <Navbar />

      {showLanding && <About />}

      <AboutMe />
      <Experience />
      <Projects/>

      <Footer />
    </>
  );
}

export default App;
