import { useState, useEffect } from "react";
import ShinyText from "../assets/ShinyText.jsx";
import "./Navbar.css";

function Navbar() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const handleClick = (item) => {
    setActive(item);

    const map = {
      about: "about-me",
      projects: "projects",
      home: "home",
      experience: "experience",
    };

    const target = document.getElementById(map[item]);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="navbar-wrapper">
      <div className="navbar-glass">
        {["home", "about", "experience" , "projects"].map((item) => (
          <button
            key={item}
            className={`nav-item ${active === item ? "active" : ""}`}
            onClick={() => handleClick(item)}
          >
            <ShinyText
              text={item.charAt(0).toUpperCase() + item.slice(1)}
              speed={active === item ? 3 : 6}
            />
          </button>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
