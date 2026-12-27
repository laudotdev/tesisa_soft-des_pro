import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Hamburger from "hamburger-react";
import tesisaToga from "../assets/tesisa-toga.svg";
import "../styles/Navbar.css";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("home");
  const navigate = useNavigate();

  const handleNavClick = (id: string) => {
    setActiveLink(id);
    setIsOpen(false);
  };

  const goTo = (path: string) => {
    setIsOpen(false);
    navigate(path);
  };

  return (
    <header className="header">
      <div className="header-container">
        <a
          className="logo"
          href="#home"
          aria-label="TESISA home"
          onClick={() => handleNavClick("home")}
        >
          <img src={tesisaToga} alt="" />
          <h2 className="logo-text">tesis<span className="logo-text">a.</span></h2>
        </a>

        <nav
          className={isOpen ? "navbar is-open" : "navbar"}
          aria-label="Primary navigation"
        >
          <div className="nav-links">
            <a
              href="#home"
              className={activeLink === "home" ? "active" : ""}
              onClick={() => handleNavClick("home")}
            >
              Home
            </a>
            <a
              href="#features"
              className={activeLink === "features" ? "active" : ""}
              onClick={() => handleNavClick("features")}
            >
              Features
            </a>
            <a
              href="#about"
              className={activeLink === "about" ? "active" : ""}
              onClick={() => handleNavClick("about")}
            >
              About
            </a>
          </div>
          <div className="nav-actions">
            <button className="login-btn" onClick={() => goTo("/login")}>
              Login
            </button>
            <button className="signup-btn" onClick={() => goTo("/signup")}>
              Sign Up
            </button>
          </div>
        </nav>

        <div className="hamburger-wrapper">
          <Hamburger toggled={isOpen} toggle={setIsOpen} size={22} />
        </div>
      </div>
    </header>
  );
}
