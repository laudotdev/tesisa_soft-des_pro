import { useState } from "react";
import Hamburger from "hamburger-react";
import "../styles/Navbar.css";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          tesis<span>a.</span>
        </div>
        <nav className="navbar">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <button className="login-btn">Login</button>
          <button className="signup-btn">Signup</button>
          <div className="hamburger-wrapper">
            <Hamburger toggled={isOpen} toggle={setIsOpen} />
          </div>
        </nav>
      </div>
    </header>
  );
}
