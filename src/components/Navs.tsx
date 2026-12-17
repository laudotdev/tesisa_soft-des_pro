import { useState } from "react";
import { Menu, X } from "lucide-react";
import "../styles/Navbar.css";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header>
      <h2 className="logo">
        Tesis<span>a.</span>
      </h2>

      <ul className={`nav-links ${isOpen ? "open" : ""}`}>
        <li>
          <a href="/" onClick={() => setIsOpen(false)}>
            Home
          </a>
        </li>
        <li>
          <a href="/features" onClick={() => setIsOpen(false)}>
            Features
          </a>
        </li>
        <li>
          <a href="/about" onClick={() => setIsOpen(false)}>
            About
          </a>
        </li>
        <button>Login</button>
        <button className="signup-btn">Signup</button>
      </ul>

      <button
        className="hamburger-btn"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </header>
  );
}
