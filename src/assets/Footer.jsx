import "./Footer.css";
import ShinyText from "./ShinyText";

function Footer() {
  return (
    <div className="footer-wrapper">
      <footer className="footer-glass">
        
        <span className="footer-item">
          <ShinyText text = "Darshan P"/>
        </span>

        <a
          href="https://www.instagram.com/darshhhannnn/?hl=en"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-item"
          aria-label="Instagram"
        >
          <i className="fab fa-instagram"></i>
        </a>

        <a
          href="https://www.linkedin.com/in/d4rp/"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-item"
          aria-label="LinkedIn"
        >
          <i className="fab fa-linkedin-in"></i>
        </a>

        <a
          href="https://github.com/darshan-jpeg"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-item"
          aria-label="GitHub"
        >
          <i className="fab fa-github"></i>
        </a>

      </footer>
    </div>
  );
}

export default Footer;
